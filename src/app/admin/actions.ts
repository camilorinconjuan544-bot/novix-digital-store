"use server";

import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";
import {
  createSession,
  currentSessionId,
  destroySession,
  getSession,
  hashPassword,
  logAudit,
  revokeOtherSessions,
  verifyPassword,
} from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";
import { createLoginChallenge, parseLoginChallenge, verifyLoginChallenge } from "@/lib/login-challenge";
import {
  loginSchema,
  newPasswordSchema,
  productSchema,
  comboSchema,
  orderStatusSchema,
} from "@/lib/validation";
import { updateOrderNotes, updateOrderStatus, OrderError } from "@/lib/services/orders";
import { clientIpFromHeaders, safeNextPath, sanitizeText } from "@/lib/http";
import type { OrderStatus } from "@/lib/types";
import {
  generateRecoveryCodes,
  hashRecoveryCode,
  matchRecoveryCode,
  normalizeRecoveryCode,
} from "@/lib/recovery";
import {
  EMAIL_CODE_PURPOSE,
  EMAIL_CODE_TTL_MINUTES,
  emailCodeExpiry,
  emailCodeIsUsable,
  emailCodeMatches,
  generateEmailCode,
  hashEmailCode,
  normalizeEmailCode,
} from "@/lib/email-code";
import { mailConfigured, passwordResetEmail, sendMail } from "@/lib/mail";


import {
  consumeBackupCode,
  formatSecretForDisplay,
  generateBackupCodes,
  generateTotpSecret,
  hashBackupCode,
  otpauthUrl,
  verifyTotp,
} from "@/lib/totp";

/** Mensaje de espera legible: minutos cuando la ventana es larga. */
function waitMessage(seconds: number): string {
  if (seconds >= 90) {
    const minutes = Math.ceil(seconds / 60);
    return `Demasiados intentos. Vuelve en ${minutes} minutos.`;
  }
  return `Demasiados intentos. Espera ${seconds} segundos.`;
}

export type ActionState = {
  ok: boolean;
  message: string;
  field?: string;
  otpRequired?: boolean;
  challenge?: string;
} | null;

export type SecurityState = {
  ok: boolean;
  message: string;
  secret?: string;
  otpauth?: string;
  backupCodes?: string[];
  recoveryCodes?: string[];
} | null;

export type RecoveryState = {
  ok: boolean;
  message: string;
} | null;

export type EmailCodeState = {
  ok: boolean;
  message: string;
  /** "verify" cuando el formulario debe pedir el código y la contraseña nueva. */
  step?: "verify";
  delivered?: boolean;
} | null;

export type TeamState = {
  ok: boolean;
  message: string;
} | null;

/**
 * Hash de relleno: cuando el correo no existe igual se ejecuta un bcrypt para
 * que el tiempo de respuesta no delate qué cuentas son válidas.
 */
const DUMMY_HASH = "$2b$12$zXGPFYSg2NZr5kctNrD6xuqqVDH4nR4s2DHnKuOe9EwKN4pQUq7wq";

async function requireSession() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return session;
}

function fieldError(error: { issues: ReadonlyArray<{ message: string; path: PropertyKey[] }> }): ActionState {
  const first = error.issues[0];
  return { ok: false, message: first?.message ?? "Revisa los datos", field: String(first?.path?.[0] ?? "") };
}

function toBool(value: FormDataEntryValue | null): boolean {
  return value === "on" || value === "true" || value === "1";
}

function toCents(value: FormDataEntryValue | null): number {
  const pesos = Number(String(value ?? "0").replace(",", "."));
  return Number.isFinite(pesos) ? Math.round(pesos * 100) : 0;
}

export async function loginAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const headerStore = await headers();
  const ip = clientIpFromHeaders(headerStore);
  const userAgent = headerStore.get("user-agent");
  const next = safeNextPath(formData.get("next"));

  const challenge = String(formData.get("challenge") ?? "").trim();
  if (challenge) {
    return completeOtpLogin({ challenge, otp: String(formData.get("otp") ?? ""), ip, userAgent, next });
  }

  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    otp: "",
  });
  if (!parsed.success) return fieldError(parsed.error);

  const [perEmail, perIp] = await Promise.all([
    rateLimit(`login:email:${parsed.data.email}`, 5, 10 * 60 * 1000),
    rateLimit(`login:ip:${ip}`, 20, 10 * 60 * 1000),
  ]);
  if (!perEmail.ok || !perIp.ok) {
    const blocked = perEmail.ok ? perIp : perEmail;
    return {
      ok: false,
      message: waitMessage(blocked.retryAfterSeconds),
    };
  }

  const admin = await prisma.adminUser.findUnique({ where: { email: parsed.data.email } });
  const passwordValid = await verifyPassword(parsed.data.password, admin?.passwordHash ?? DUMMY_HASH);

  if (admin && passwordValid && !admin.active) {
    await prisma.auditLog.create({
      data: {
        actor: admin.email,
        action: "auth.login_blocked",
        entity: "AdminUser",
        entityId: admin.id,
        detail: JSON.stringify({ ip, reason: "inactive" }),
      },
    });
    return {
      ok: false,
      field: "email",
      message:
        "La contraseña es correcta, pero esta cuenta está desactivada: un propietario debe reactivarla.",
    };
  }

  if (!admin || !passwordValid) {
    await prisma.auditLog.create({
      data: {
        actor: parsed.data.email,
        action: "auth.login_failed",
        entity: "AdminUser",
        detail: JSON.stringify({ ip, stage: "password" }),
      },
    });
    // Los intentos que quedan se cuentan antes de gastar este, de ahí el +1.
    const left = Math.max(perEmail.remaining + 1, 0);
    const suffix =
      left <= 2
        ? ` Te queda${left === 1 ? "" : "n"} ${left} intento${left === 1 ? "" : "s"} antes del bloqueo temporal.`
        : "";
    return {
      ok: false,
      field: "password",
      message: `Correo o contraseña incorrectos. Revisa mayúsculas y que el correo sea el del panel.${suffix}`,
    };
  }

  if (admin.totpEnabledAt && admin.totpSecret) return startOtpStep(admin);
  return establishSession(admin, { ip, userAgent, next });
}

/** Verifica el código de la app autenticadora y abre la sesión. */
async function completeOtpLogin(params: {
  challenge: string;
  otp: string;
  ip: string;
  userAgent: string | null;
  next: string | null;
}): Promise<ActionState> {
  const parsedChallenge = parseLoginChallenge(params.challenge);
  const expired: ActionState = {
    ok: false,
    message: "La verificación expiró. Vuelve a escribir tu contraseña.",
  };
  if (!parsedChallenge) return expired;

  const limit = await rateLimit(`login:otp:${parsedChallenge.adminId}`, 8, 10 * 60 * 1000);
  if (!limit.ok) {
    return {
      ok: false,
      otpRequired: true,
      challenge: params.challenge,
      message: waitMessage(limit.retryAfterSeconds),
    };
  }

  const admin = await prisma.adminUser.findUnique({ where: { id: parsedChallenge.adminId } });
  if (!admin || !admin.active || !admin.totpEnabledAt || !admin.totpSecret) return expired;
  if (!verifyLoginChallenge(params.challenge, admin.passwordHash)) return expired;

  const token = params.otp.trim();
  if (!token) {
    return {
      ok: false,
      otpRequired: true,
      challenge: params.challenge,
      field: "otp",
      message: "Escribe el código de 6 dígitos de tu app autenticadora.",
    };
  }

  if (!verifyTotp(admin.totpSecret, token)) {
    const remainingBackup = consumeBackupCode(admin.totpBackupCodes, token);
    if (remainingBackup) {
      await prisma.adminUser.update({
        where: { id: admin.id },
        data: { totpBackupCodes: JSON.stringify(remainingBackup) },
      });
      await logAudit({
        actor: admin.email,
        action: "auth.backup_code_used",
        entity: "AdminUser",
        entityId: admin.id,
        detail: { remaining: remainingBackup.length },
      });
    } else {
      // Un código de recuperación sustituye al segundo factor cuando se perdió el teléfono.
      const remainingRecovery = await consumeRecoveryCode(admin.id, token);
      if (remainingRecovery === null) {
        await prisma.auditLog.create({
          data: {
            actor: admin.email,
            action: "auth.login_failed",
            entity: "AdminUser",
            entityId: admin.id,
            detail: JSON.stringify({ ip: params.ip, stage: "totp" }),
          },
        });
        return {
          ok: false,
          otpRequired: true,
          challenge: params.challenge,
          field: "otp",
          message: "Código incorrecto o expirado.",
        };
      }
      await logAudit({
        actor: admin.email,
        action: "auth.recovery_code_used",
        entity: "AdminUser",
        entityId: admin.id,
        detail: { remaining: remainingRecovery, ip: params.ip },
      });
    }
  }

  return establishSession(admin, params);
}

type PendingAdmin = { id: string; email: string; passwordHash: string; totpEnabledAt: Date | null };

/** Segundo paso: la contraseña ya quedó validada, solo falta el código. */
function startOtpStep(admin: PendingAdmin): ActionState {
  return {
    ok: false,
    otpRequired: true,
    challenge: createLoginChallenge(admin.id, admin.passwordHash),
    field: "otp",
    message: "Escribe el código de 6 dígitos de tu app autenticadora.",
  };
}

async function establishSession(
  admin: PendingAdmin,
  params: { ip: string; userAgent: string | null; next: string | null },
): Promise<never> {
  await prisma.adminUser.update({ where: { id: admin.id }, data: { lastLoginAt: new Date() } });
  await createSession(admin.id, params.userAgent);
  await logAudit({
    actor: admin.email,
    action: "auth.login",
    entity: "AdminUser",
    entityId: admin.id,
    detail: {
      ip: params.ip,
      userAgent: params.userAgent?.slice(0, 120) ?? null,
      otp: Boolean(admin.totpEnabledAt),
    },
  });

  redirect(params.next ?? "/admin");
}

export async function logoutAction(): Promise<void> {
  const session = await getSession();
  if (session) {
    await logAudit({ actor: session.email, action: "auth.logout", entity: "AdminUser", entityId: session.id });
  }
  await destroySession();
  redirect("/admin/login");
}

export async function saveProductAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await requireSession();
  const id = String(formData.get("id") ?? "");

  const parsed = productSchema.safeParse({
    slug: formData.get("slug"),
    name: formData.get("name"),
    categoryId: formData.get("categoryId"),
    tagline: formData.get("tagline"),
    description: formData.get("description"),
    modality: formData.get("modality"),
    duration: formData.get("duration"),
    conditions: formData.get("conditions"),
    price: toCents(formData.get("price")),
    comparePrice: formData.get("comparePrice") ? toCents(formData.get("comparePrice")) : null,
    availability: formData.get("availability"),
    badge: formData.get("badge") ?? "",
    accent: formData.get("accent"),
    art: formData.get("art"),
    featured: toBool(formData.get("featured")),
    active: toBool(formData.get("active")),
    priceVerified: toBool(formData.get("priceVerified")),
    sortOrder: Number(formData.get("sortOrder") ?? 0),
  });

  if (!parsed.success) return fieldError(parsed.error);

  const data = {
    ...parsed.data,
    badge: parsed.data.badge ? sanitizeText(parsed.data.badge, 30) : null,
    comparePrice: parsed.data.comparePrice || null,
  };

  const duplicate = await prisma.product.findUnique({ where: { slug: data.slug } });
  if (duplicate && duplicate.id !== id) {
    return { ok: false, message: "Ya existe un producto con ese slug.", field: "slug" };
  }

  if (id) {
    const existing = await prisma.product.findUnique({ where: { id }, select: { id: true } });
    if (!existing) return { ok: false, message: "El producto ya no existe." };
    await prisma.product.update({ where: { id }, data });
    await logAudit({ actor: session.email, action: "product.update", entity: "Product", entityId: id, detail: { slug: data.slug } });
    revalidatePath("/admin/productos");
    revalidatePath("/");
    revalidatePath("/catalogo");
    revalidatePath(`/producto/${data.slug}`);
    return { ok: true, message: "Producto actualizado." };
  }

  const created = await prisma.product.create({ data });
  await logAudit({ actor: session.email, action: "product.create", entity: "Product", entityId: created.id, detail: { slug: created.slug } });
  revalidatePath("/admin/productos");
  revalidatePath("/");
  revalidatePath("/catalogo");
  redirect("/admin/productos?creado=1");
}

export async function toggleProductAction(formData: FormData): Promise<void> {
  const session = await requireSession();
  const id = String(formData.get("id") ?? "");
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) return;

  await prisma.product.update({ where: { id }, data: { active: !product.active } });
  await logAudit({
    actor: session.email,
    action: "product.toggle",
    entity: "Product",
    entityId: id,
    detail: { active: !product.active },
  });
  revalidatePath("/admin/productos");
  revalidatePath("/");
  revalidatePath("/catalogo");
}

export async function verifyPriceAction(formData: FormData): Promise<void> {
  const session = await requireSession();
  const id = String(formData.get("id") ?? "");
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) return;

  await prisma.product.update({ where: { id }, data: { priceVerified: !product.priceVerified } });
  await logAudit({
    actor: session.email,
    action: "product.verify_price",
    entity: "Product",
    entityId: id,
    detail: { priceVerified: !product.priceVerified },
  });
  revalidatePath("/admin/productos");
  revalidatePath("/");
  revalidatePath("/catalogo");
  revalidatePath(`/producto/${product.slug}`);
}

export async function deleteProductAction(formData: FormData): Promise<void> {
  const session = await requireSession();
  const id = String(formData.get("id") ?? "");
  const product = await prisma.product.findUnique({
    where: { id },
    include: { _count: { select: { items: true } } },
  });
  if (!product) return;

  if (product._count.items > 0) {
    await prisma.product.update({ where: { id }, data: { active: false } });
    await logAudit({
      actor: session.email,
      action: "product.deactivate",
      entity: "Product",
      entityId: id,
      detail: { reason: "Tiene pedidos asociados" },
    });
  } else {
    await prisma.product.delete({ where: { id } });
    await logAudit({ actor: session.email, action: "product.delete", entity: "Product", entityId: id });
  }
  revalidatePath("/admin/productos");
  revalidatePath("/catalogo");
}

export async function updateOrderStatusAction(formData: FormData): Promise<void> {
  const session = await requireSession();
  const orderId = String(formData.get("orderId") ?? "");
  const parsed = orderStatusSchema.safeParse({
    status: formData.get("status"),
    note: formData.get("note") ?? undefined,
  });
  if (!parsed.success) return;

  const exists = await prisma.order.findUnique({ where: { id: orderId }, select: { id: true } });
  if (!exists) redirect("/admin/pedidos?error=pedido-no-encontrado");

  try {
    await updateOrderStatus({
      orderId,
      status: parsed.data.status as OrderStatus,
      actor: session.email,
      note: parsed.data.note,
    });
  } catch (error) {
    if (error instanceof OrderError) {
      redirect(`/admin/pedidos/${orderId}?error=${encodeURIComponent(error.message)}`);
    }
    throw error;
  }

  revalidatePath(`/admin/pedidos/${orderId}`);
  revalidatePath("/admin/pedidos");
  revalidatePath("/admin");
}

export async function saveOrderNotesAction(formData: FormData): Promise<void> {
  const session = await requireSession();
  const orderId = String(formData.get("orderId") ?? "");
  const exists = await prisma.order.findUnique({ where: { id: orderId }, select: { id: true } });
  if (!exists) return;
  const notes = sanitizeText(String(formData.get("adminNotes") ?? ""), 1000);
  await updateOrderNotes(orderId, notes, session.email);
  revalidatePath(`/admin/pedidos/${orderId}`);
}

export async function saveComboAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const session = await requireSession();
  const id = String(formData.get("id") ?? "");
  const productSlugs = formData.getAll("productSlugs").map(String);

  const parsed = comboSchema.safeParse({
    slug: formData.get("slug"),
    name: formData.get("name"),
    tagline: formData.get("tagline"),
    description: formData.get("description"),
    productSlugs,
    discountPercent: Number(formData.get("discountPercent") ?? 0),
    startsAt: formData.get("startsAt") ?? "",
    endsAt: formData.get("endsAt") ?? "",
    active: toBool(formData.get("active")),
    accent: formData.get("accent") ?? "#B7FF00",
    art: formData.get("art") ?? "stack",
  });

  if (!parsed.success) return fieldError(parsed.error);

  const data = {
    slug: parsed.data.slug,
    name: parsed.data.name,
    tagline: parsed.data.tagline,
    description: parsed.data.description,
    productSlugs: JSON.stringify(parsed.data.productSlugs),
    discountPercent: parsed.data.discountPercent,
    startsAt: parsed.data.startsAt ? new Date(parsed.data.startsAt) : null,
    endsAt: parsed.data.endsAt ? new Date(parsed.data.endsAt) : null,
    active: parsed.data.active ?? true,
    accent: parsed.data.accent ?? "#B7FF00",
    art: parsed.data.art ?? "stack",
  };

  const duplicate = await prisma.combo.findUnique({ where: { slug: data.slug } });
  if (duplicate && duplicate.id !== id) {
    return { ok: false, message: "Ya existe un combo con ese slug.", field: "slug" };
  }

  if (id) {
    await prisma.combo.update({ where: { id }, data });
    await logAudit({ actor: session.email, action: "combo.update", entity: "Combo", entityId: id, detail: { slug: data.slug } });
    revalidatePath("/admin/promociones");
    revalidatePath("/");
    revalidatePath("/combos");
    return { ok: true, message: "Promoción actualizada." };
  }

  const created = await prisma.combo.create({ data });
  await logAudit({ actor: session.email, action: "combo.create", entity: "Combo", entityId: created.id, detail: { slug: created.slug } });
  revalidatePath("/admin/promociones");
  revalidatePath("/combos");
  return { ok: true, message: "Promoción creada." };
}

export async function deleteComboAction(formData: FormData): Promise<void> {
  const session = await requireSession();
  const id = String(formData.get("id") ?? "");
  const combo = await prisma.combo.findUnique({ where: { id } });
  if (!combo) return;
  await prisma.combo.delete({ where: { id } });
  await logAudit({ actor: session.email, action: "combo.delete", entity: "Combo", entityId: id, detail: { slug: combo.slug } });
  revalidatePath("/admin/promociones");
  revalidatePath("/combos");
}

async function currentAdmin() {
  const session = await requireSession();
  const admin = await prisma.adminUser.findUnique({ where: { id: session.id } });
  if (!admin) redirect("/admin/login");
  return admin;
}

export async function startTotpSetupAction(): Promise<SecurityState> {
  const admin = await currentAdmin();
  if (admin.totpEnabledAt) {
    return { ok: false, message: "La verificación en dos pasos ya está activa." };
  }

  const secret = generateTotpSecret();
  await prisma.adminUser.update({
    where: { id: admin.id },
    data: { totpSecret: secret, totpEnabledAt: null },
  });
  await logAudit({ actor: admin.email, action: "auth.2fa_setup_started", entity: "AdminUser", entityId: admin.id });

  return {
    ok: true,
    message: "Agrega la cuenta en tu app autenticadora y confirma con un código.",
    secret: formatSecretForDisplay(secret),
    otpauth: otpauthUrl({ secret, account: admin.email }),
  };
}

export async function enableTotpAction(
  _prev: SecurityState,
  formData: FormData,
): Promise<SecurityState> {
  const admin = await currentAdmin();
  if (!admin.totpSecret) {
    return { ok: false, message: "Genera un código nuevo antes de continuar." };
  }

  const code = String(formData.get("otp") ?? "");
  if (!verifyTotp(admin.totpSecret, code)) {
    return { ok: false, message: "El código no coincide. Revisa la hora de tu teléfono." };
  }

  const codes = generateBackupCodes();
  await prisma.adminUser.update({
    where: { id: admin.id },
    data: {
      totpEnabledAt: new Date(),
      totpBackupCodes: JSON.stringify(codes.map(hashBackupCode)),
    },
  });
  await logAudit({ actor: admin.email, action: "auth.2fa_enabled", entity: "AdminUser", entityId: admin.id });
  await revokeOtherSessions(admin.id);

  return {
    ok: true,
    message: "Verificación en dos pasos activada. Guarda estos códigos de respaldo.",
    backupCodes: codes,
  };
}

export async function disableTotpAction(
  _prev: SecurityState,
  formData: FormData,
): Promise<SecurityState> {
  const admin = await currentAdmin();
  const password = String(formData.get("password") ?? "");
  const code = String(formData.get("otp") ?? "");

  const passwordValid = await verifyPassword(password, admin.passwordHash);
  const codeValid =
    (admin.totpSecret ? verifyTotp(admin.totpSecret, code) : false) ||
    Boolean(consumeBackupCode(admin.totpBackupCodes, code));

  if (!passwordValid || !codeValid) {
    return { ok: false, message: "Contraseña o código incorrectos." };
  }

  await prisma.adminUser.update({
    where: { id: admin.id },
    data: { totpSecret: null, totpEnabledAt: null, totpBackupCodes: null },
  });
  await logAudit({ actor: admin.email, action: "auth.2fa_disabled", entity: "AdminUser", entityId: admin.id });

  return { ok: true, message: "Verificación en dos pasos desactivada." };
}

export async function regenerateBackupCodesAction(
  _prev: SecurityState,
  formData: FormData,
): Promise<SecurityState> {
  const admin = await currentAdmin();
  if (!admin.totpEnabledAt) {
    return { ok: false, message: "Activa primero la verificación en dos pasos." };
  }

  const password = String(formData.get("password") ?? "");
  if (!(await verifyPassword(password, admin.passwordHash))) {
    return { ok: false, message: "Contraseña incorrecta." };
  }

  const codes = generateBackupCodes();
  await prisma.adminUser.update({
    where: { id: admin.id },
    data: { totpBackupCodes: JSON.stringify(codes.map(hashBackupCode)) },
  });
  await logAudit({
    actor: admin.email,
    action: "auth.backup_codes_regenerated",
    entity: "AdminUser",
    entityId: admin.id,
  });

  return { ok: true, message: "Códigos nuevos. Los anteriores ya no funcionan.", backupCodes: codes };
}

/** Consume un código de recuperación y devuelve cuántos quedan, o `null` si no sirve. */
async function consumeRecoveryCode(adminId: string, code: string): Promise<number | null> {
  if (normalizeRecoveryCode(code).length !== 16) return null;

  let codes: { id: string; codeHash: string }[];
  try {
    codes = await prisma.adminRecoveryCode.findMany({
      where: { adminId, usedAt: null },
      select: { id: true, codeHash: true },
    });
  } catch {
    // Sin la migración aplicada el 2FA sigue funcionando: el código no aplica.
    return null;
  }

  const matchedHash = matchRecoveryCode(codes.map((entry) => entry.codeHash), code);
  const matched = matchedHash ? codes.find((entry) => entry.codeHash === matchedHash) : undefined;
  if (!matched) return null;

  await prisma.adminRecoveryCode.update({ where: { id: matched.id }, data: { usedAt: new Date() } });
  return codes.length - 1;
}

/** Postgres responde P2021 cuando falta la tabla de códigos de recuperación. */
const RECOVERY_MIGRATION_HINT =
  "Esta función necesita la migración de la base de datos. Ejecuta `npm run db:deploy`.";

function isMissingTable(error: unknown): boolean {
  return typeof error === "object" && error !== null && (error as { code?: string }).code === "P2021";
}

export async function generateRecoveryCodesAction(
  _prev: SecurityState,
  formData: FormData,
): Promise<SecurityState> {
  const admin = await currentAdmin();
  const current = String(formData.get("currentPassword") ?? "");

  if (!(await verifyPassword(current, admin.passwordHash))) {
    return { ok: false, message: "La contraseña actual no coincide." };
  }

  const codes = generateRecoveryCodes();
  try {
    await prisma.$transaction([
      prisma.adminRecoveryCode.deleteMany({ where: { adminId: admin.id } }),
      prisma.adminRecoveryCode.createMany({
        data: codes.map((code) => ({ adminId: admin.id, codeHash: hashRecoveryCode(code) })),
      }),
    ]);
  } catch (error) {
    if (isMissingTable(error)) return { ok: false, message: RECOVERY_MIGRATION_HINT };
    throw error;
  }

  await logAudit({
    actor: admin.email,
    action: "auth.recovery_codes_generated",
    entity: "AdminUser",
    entityId: admin.id,
    detail: { count: codes.length },
  });

  return {
    ok: true,
    message: "Códigos nuevos. Los anteriores ya no sirven: guarda estos en un lugar seguro.",
    recoveryCodes: codes,
  };
}

export async function recoverPasswordAction(
  _prev: RecoveryState,
  formData: FormData,
): Promise<RecoveryState> {
  const headerStore = await headers();
  const ip = clientIpFromHeaders(headerStore);

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const code = String(formData.get("code") ?? "");
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirmPassword") ?? "");

  const emailCheck = loginSchema.shape.email.safeParse(email);
  if (!emailCheck.success) return { ok: false, message: "Escribe un correo válido." };

  if (normalizeRecoveryCode(code).length !== 16) {
    return { ok: false, message: "El código tiene 16 caracteres, tipo A1B2-C3D4-E5F6-7890." };
  }

  const passwordCheck = newPasswordSchema.safeParse(password);
  if (!passwordCheck.success) {
    return { ok: false, message: passwordCheck.error.issues[0]?.message ?? "Contraseña inválida." };
  }
  if (password !== confirm) {
    return { ok: false, message: "La confirmación no coincide." };
  }

  const [perEmail, perIp] = await Promise.all([
    rateLimit(`recover:email:${email}`, 5, 10 * 60 * 1000),
    rateLimit(`recover:ip:${ip}`, 10, 10 * 60 * 1000),
  ]);
  if (!perEmail.ok || !perIp.ok) {
    const blocked = perEmail.ok ? perIp : perEmail;
    return {
      ok: false,
      message: waitMessage(blocked.retryAfterSeconds),
    };
  }

  const admin = await prisma.adminUser.findUnique({
    where: { email },
    select: { id: true, email: true, active: true },
  });

  let codes: { id: string; codeHash: string }[] = [];
  if (admin?.active) {
    try {
      codes = await prisma.adminRecoveryCode.findMany({
        where: { adminId: admin.id, usedAt: null },
        select: { id: true, codeHash: true },
      });
    } catch (error) {
      if (isMissingTable(error)) return { ok: false, message: RECOVERY_MIGRATION_HINT };
      throw error;
    }
  }

  const matchedHash = admin?.active ? matchRecoveryCode(codes.map((entry) => entry.codeHash), code) : null;
  const matched = matchedHash ? codes.find((entry) => entry.codeHash === matchedHash) : undefined;

  if (!admin || !admin.active || !matched) {
    await prisma.auditLog.create({
      data: {
        actor: email,
        action: "auth.password_recovery_failed",
        entity: "AdminUser",
        entityId: admin?.id ?? null,
        detail: JSON.stringify({ ip }),
      },
    });
    // Mismo mensaje siempre: no revela si el correo existe ni si el código sobraba.
    return { ok: false, message: "El correo o el código no coinciden. Revisa e intenta de nuevo." };
  }

  const passwordHash = await hashPassword(password);
  await prisma.$transaction([
    prisma.adminRecoveryCode.update({ where: { id: matched.id }, data: { usedAt: new Date() } }),
    prisma.adminUser.update({ where: { id: admin.id }, data: { passwordHash } }),
    prisma.session.deleteMany({ where: { adminId: admin.id } }),
  ]);

  await logAudit({
    actor: admin.email,
    action: "auth.password_recovered",
    entity: "AdminUser",
    entityId: admin.id,
    detail: {
      ip,
      userAgent: headerStore.get("user-agent")?.slice(0, 200) ?? null,
      remainingCodes: codes.length - 1,
    },
  });

  redirect("/admin/login?recuperado=1");
}

export async function changePasswordAction(
  _prev: SecurityState,
  formData: FormData,
): Promise<SecurityState> {
  const admin = await currentAdmin();
  const current = String(formData.get("currentPassword") ?? "");
  const next = String(formData.get("newPassword") ?? "");
  const confirm = String(formData.get("confirmPassword") ?? "");

  if (!(await verifyPassword(current, admin.passwordHash))) {
    return { ok: false, message: "La contraseña actual no coincide." };
  }

  const parsed = newPasswordSchema.safeParse(next);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? "Contraseña inválida." };
  }
  if (next !== confirm) return { ok: false, message: "La confirmación no coincide." };
  if (next === current) return { ok: false, message: "Usa una contraseña distinta a la actual." };

  await prisma.adminUser.update({
    where: { id: admin.id },
    data: { passwordHash: await hashPassword(next) },
  });
  const revoked = await revokeOtherSessions(admin.id);
  await logAudit({
    actor: admin.email,
    action: "auth.password_changed",
    entity: "AdminUser",
    entityId: admin.id,
    detail: { revokedSessions: revoked },
  });

  return { ok: true, message: `Contraseña actualizada. Sesiones cerradas: ${revoked}.` };
}

export async function revokeSessionAction(formData: FormData): Promise<void> {
  const session = await requireSession();
  const target = String(formData.get("sessionId") ?? "");
  if (!target) return;

  const deleted = await prisma.session.deleteMany({ where: { id: target, adminId: session.id } });
  await logAudit({
    actor: session.email,
    action: "auth.session_revoked",
    entity: "AdminUser",
    entityId: session.id,
    detail: { sessionId: target.slice(0, 16), deleted: deleted.count },
  });

  if (target === (await currentSessionId())) {
    await destroySession();
    redirect("/admin/login");
  }
  revalidatePath("/admin/seguridad");
}

export async function logoutEverywhereAction(): Promise<void> {
  const session = await requireSession();
  const revoked = await revokeOtherSessions(session.id);
  await logAudit({
    actor: session.email,
    action: "auth.sessions_revoked",
    entity: "AdminUser",
    entityId: session.id,
    detail: { revoked },
  });
  redirect("/admin/seguridad?cerradas=1");
}

const EMAIL_CODE_MIGRATION_HINT =
  "Esta función necesita la migración de la base de datos. Ejecuta `npm run db:deploy`.";

/**
 * Primer paso de la recuperación por correo: genera un código de 6 dígitos, lo
 * guarda hasheado y lo envía. La respuesta es la misma exista o no la cuenta,
 * para no revelar qué correos tienen acceso al panel.
 */
export async function requestEmailCodeAction(
  _prev: EmailCodeState,
  formData: FormData,
): Promise<EmailCodeState> {
  const headerStore = await headers();
  const ip = clientIpFromHeaders(headerStore);
  const email = String(formData.get("email") ?? "").trim().toLowerCase();

  const emailCheck = loginSchema.shape.email.safeParse(email);
  if (!emailCheck.success) {
    return { ok: false, message: "Escribe un correo válido, por ejemplo admin@novix.store." };
  }

  const [perEmail, perIp] = await Promise.all([
    rateLimit(`code:email:${email}`, 3, 15 * 60 * 1000),
    rateLimit(`code:ip:${ip}`, 10, 15 * 60 * 1000),
  ]);
  if (!perEmail.ok || !perIp.ok) {
    const blocked = perEmail.ok ? perIp : perEmail;
    return {
      ok: false,
      message: `Demasiadas solicitudes. Espera ${blocked.retryAfterSeconds} segundos e intenta otra vez.`,
    };
  }

  const verifyStep = {
    ok: true,
    step: "verify" as const,
    message: `Si ese correo pertenece a una cuenta del panel, enviamos un código de 6 dígitos. Vence en ${EMAIL_CODE_TTL_MINUTES} minutos.`,
  };

  const admin = await prisma.adminUser.findUnique({
    where: { email },
    select: { id: true, email: true, active: true },
  });

  if (!admin?.active) {
    await logAudit({
      actor: email,
      action: "auth.email_code_requested",
      entity: "AdminUser",
      detail: { ip, delivered: false, reason: "sin_cuenta_activa" },
    });
    return verifyStep;
  }

  const code = generateEmailCode();
  const recordId = randomUUID();

  try {
    await prisma.$transaction([
      prisma.adminEmailCode.updateMany({
        where: { adminId: admin.id, purpose: EMAIL_CODE_PURPOSE, usedAt: null },
        data: { usedAt: new Date() },
      }),
      prisma.adminEmailCode.create({
        data: {
          id: recordId,
          adminId: admin.id,
          codeHash: hashEmailCode(recordId, code),
          purpose: EMAIL_CODE_PURPOSE,
          expiresAt: emailCodeExpiry(),
        },
      }),
    ]);
  } catch (error) {
    if (isMissingTable(error)) return { ok: false, message: EMAIL_CODE_MIGRATION_HINT };
    throw error;
  }

  const result = await sendMail({ to: admin.email, ...passwordResetEmail(code, EMAIL_CODE_TTL_MINUTES) });

  if (!result.sent) {
    // Sin proveedor de correo el código solo existe aquí; sirve para operar el
    // panel desde el servidor mientras se configura RESEND_API_KEY.
    console.warn(`[admin-recovery] correo no enviado (${result.error}). Código de ${admin.email}: ${code}`);
  }

  await logAudit({
    actor: admin.email,
    action: "auth.email_code_requested",
    entity: "AdminUser",
    entityId: admin.id,
    detail: { ip, delivered: result.sent, error: result.error ?? null },
  });

  if (!result.sent) {
    return {
      ok: mailConfigured(),
      step: "verify",
      delivered: false,
      message: mailConfigured()
        ? "El código se generó pero el envío del correo falló. Pide uno nuevo en unos minutos o usa un código de recuperación guardado."
        : "No hay proveedor de correo configurado (RESEND_API_KEY): el código quedó en el log del servidor. Configúralo para recibirlo por correo o usa un código de recuperación guardado.",
    };
  }

  return { ...verifyStep, delivered: true };
}

/** Segundo paso: valida el código del correo y cambia la contraseña. */
export async function resetPasswordWithEmailCodeAction(
  _prev: RecoveryState,
  formData: FormData,
): Promise<RecoveryState> {
  const headerStore = await headers();
  const ip = clientIpFromHeaders(headerStore);
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const code = String(formData.get("code") ?? "");
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirmPassword") ?? "");

  const emailCheck = loginSchema.shape.email.safeParse(email);
  if (!emailCheck.success) return { ok: false, message: "Escribe un correo válido." };

  if (normalizeEmailCode(code).length !== 6) {
    return { ok: false, message: "El código del correo tiene 6 dígitos." };
  }

  const passwordCheck = newPasswordSchema.safeParse(password);
  if (!passwordCheck.success) {
    return { ok: false, message: passwordCheck.error.issues[0]?.message ?? "Contraseña inválida." };
  }
  if (password !== confirm) return { ok: false, message: "La confirmación no coincide." };

  const [perEmail, perIp] = await Promise.all([
    rateLimit(`code-verify:email:${email}`, 10, 15 * 60 * 1000),
    rateLimit(`code-verify:ip:${ip}`, 20, 15 * 60 * 1000),
  ]);
  if (!perEmail.ok || !perIp.ok) {
    const blocked = perEmail.ok ? perIp : perEmail;
    return {
      ok: false,
      message: waitMessage(blocked.retryAfterSeconds),
    };
  }

  const admin = await prisma.adminUser.findUnique({
    where: { email },
    select: { id: true, email: true, active: true },
  });

  let rows: { id: string; codeHash: string; attempts: number; expiresAt: Date; usedAt: Date | null }[] = [];
  if (admin?.active) {
    try {
      rows = await prisma.adminEmailCode.findMany({
        where: { adminId: admin.id, purpose: EMAIL_CODE_PURPOSE, usedAt: null },
        orderBy: { createdAt: "desc" },
        take: 5,
        select: { id: true, codeHash: true, attempts: true, expiresAt: true, usedAt: true },
      });
    } catch (error) {
      if (isMissingTable(error)) return { ok: false, message: EMAIL_CODE_MIGRATION_HINT };
      throw error;
    }
  }

  const candidate = admin?.active
    ? rows.find((row) => emailCodeIsUsable(row) && emailCodeMatches(row.id, row.codeHash, code))
    : undefined;

  if (!admin?.active || !candidate) {
    const newest = rows[0];
    if (newest) {
      await prisma.adminEmailCode.update({
        where: { id: newest.id },
        data: { attempts: { increment: 1 } },
      });
    }
    await logAudit({
      actor: email,
      action: "auth.email_code_failed",
      entity: "AdminUser",
      entityId: admin?.id,
      detail: { ip },
    });
    return { ok: false, message: "El código no es válido o ya venció. Pide uno nuevo." };
  }

  const passwordHash = await hashPassword(password);
  await prisma.$transaction([
    prisma.adminEmailCode.update({ where: { id: candidate.id }, data: { usedAt: new Date() } }),
    prisma.adminUser.update({ where: { id: admin.id }, data: { passwordHash } }),
    prisma.session.deleteMany({ where: { adminId: admin.id } }),
  ]);

  await logAudit({
    actor: admin.email,
    action: "auth.password_recovered_email",
    entity: "AdminUser",
    entityId: admin.id,
    detail: { ip, userAgent: headerStore.get("user-agent")?.slice(0, 200) ?? null },
  });

  redirect("/admin/login?recuperado=1");
}

async function requireOwner() {
  const admin = await currentAdmin();
  return admin.role === "owner" ? admin : null;
}

const TEAM_ROLES = new Set(["owner", "admin"]);

/** Alta de un usuario del panel. Solo el propietario reparte accesos. */
export async function createTeamMemberAction(
  _prev: TeamState,
  formData: FormData,
): Promise<TeamState> {
  const owner = await requireOwner();
  if (!owner) {
    return { ok: false, message: "Solo el propietario de la tienda puede crear usuarios." };
  }

  const name = sanitizeText(String(formData.get("name") ?? ""), 80);
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const role = String(formData.get("role") ?? "admin").trim();
  const password = String(formData.get("password") ?? "");

  if (name.length < 2) return { ok: false, message: "Escribe el nombre de la persona." };

  const emailCheck = loginSchema.shape.email.safeParse(email);
  if (!emailCheck.success) return { ok: false, message: "Escribe un correo válido." };
  if (!TEAM_ROLES.has(role)) return { ok: false, message: "Elige un rol válido." };

  const passwordCheck = newPasswordSchema.safeParse(password);
  if (!passwordCheck.success) {
    return { ok: false, message: passwordCheck.error.issues[0]?.message ?? "Contraseña inválida." };
  }

  const existing = await prisma.adminUser.findUnique({ where: { email }, select: { id: true } });
  if (existing) return { ok: false, message: "Ya existe una cuenta con ese correo." };

  const created = await prisma.adminUser.create({
    data: { name, email, role, passwordHash: await hashPassword(password) },
    select: { id: true },
  });

  await logAudit({
    actor: owner.email,
    action: "team.member_created",
    entity: "AdminUser",
    entityId: created.id,
    detail: { email, role },
  });
  revalidatePath("/admin/usuarios");

  return { ok: true, message: `${name} ya puede entrar con ${email}.` };
}

/** Activa, desactiva, cambia el rol o repone la contraseña de otro usuario. */
export async function updateTeamMemberAction(
  _prev: TeamState,
  formData: FormData,
): Promise<TeamState> {
  const owner = await requireOwner();
  if (!owner) {
    return { ok: false, message: "Solo el propietario de la tienda puede cambiar el equipo." };
  }

  const id = String(formData.get("id") ?? "");
  const op = String(formData.get("op") ?? "");

  const target = await prisma.adminUser.findUnique({
    where: { id },
    select: { id: true, email: true, name: true, role: true, active: true },
  });
  if (!target) return { ok: false, message: "Ese usuario ya no existe." };

  const otherActiveOwners = await prisma.adminUser.count({
    where: { role: "owner", active: true, NOT: { id: target.id } },
  });

  if (op === "activate" || op === "deactivate") {
    const active = op === "activate";
    if (!active && target.id === owner.id) {
      return { ok: false, message: "No puedes desactivar tu propia cuenta." };
    }
    if (!active && target.role === "owner" && otherActiveOwners === 0) {
      return { ok: false, message: "Debe quedar al menos un propietario activo." };
    }

    await prisma.adminUser.update({ where: { id: target.id }, data: { active } });
    if (!active) await prisma.session.deleteMany({ where: { adminId: target.id } });
    await logAudit({
      actor: owner.email,
      action: active ? "team.member_activated" : "team.member_deactivated",
      entity: "AdminUser",
      entityId: target.id,
      detail: { email: target.email },
    });
    revalidatePath("/admin/usuarios");
    return {
      ok: true,
      message: active
        ? `${target.name} ya puede volver a entrar.`
        : `${target.name} ya no puede entrar; sus sesiones quedaron cerradas.`,
    };
  }

  if (op === "role") {
    const role = String(formData.get("role") ?? "").trim();
    if (!TEAM_ROLES.has(role)) return { ok: false, message: "Elige un rol válido." };
    if (role === target.role) return { ok: true, message: "Ese ya es su rol." };
    if (target.id === owner.id && role !== "owner") {
      return { ok: false, message: "No puedes quitarte el rol de propietario." };
    }
    if (target.role === "owner" && target.active && otherActiveOwners === 0) {
      return { ok: false, message: "Debe quedar al menos un propietario activo." };
    }

    await prisma.adminUser.update({ where: { id: target.id }, data: { role } });
    await logAudit({
      actor: owner.email,
      action: "team.role_changed",
      entity: "AdminUser",
      entityId: target.id,
      detail: { email: target.email, from: target.role, to: role },
    });
    revalidatePath("/admin/usuarios");
    return {
      ok: true,
      message: `${target.name}: rol ${role === "owner" ? "propietario" : "administrador"}.`,
    };
  }

  if (op === "password") {
    const password = String(formData.get("password") ?? "");
    const passwordCheck = newPasswordSchema.safeParse(password);
    if (!passwordCheck.success) {
      return { ok: false, message: passwordCheck.error.issues[0]?.message ?? "Contraseña inválida." };
    }

    await prisma.adminUser.update({
      where: { id: target.id },
      data: { passwordHash: await hashPassword(password) },
    });
    await prisma.session.deleteMany({ where: { adminId: target.id } });
    await logAudit({
      actor: owner.email,
      action: "team.password_reset",
      entity: "AdminUser",
      entityId: target.id,
      detail: { email: target.email },
    });
    revalidatePath("/admin/usuarios");
    return { ok: true, message: `Contraseña de ${target.name} actualizada; sus sesiones quedaron cerradas.` };
  }

  return { ok: false, message: "Acción desconocida." };
}
