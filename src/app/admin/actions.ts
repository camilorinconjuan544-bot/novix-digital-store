"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";
import {
  createSession,
  destroySession,
  getSession,
  logAudit,
  verifyPassword,
} from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";
import { loginSchema, productSchema, comboSchema, orderStatusSchema } from "@/lib/validation";
import { updateOrderNotes, updateOrderStatus, OrderError } from "@/lib/services/orders";
import { clientIpFromHeaders, sanitizeText } from "@/lib/http";
import type { OrderStatus } from "@/lib/types";

export type ActionState = { ok: boolean; message: string; field?: string } | null;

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

  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return fieldError(parsed.error);

  const limit = rateLimit(`login:${ip}:${parsed.data.email}`, 5, 10 * 60 * 1000);
  if (!limit.ok) {
    return {
      ok: false,
      message: `Demasiados intentos. Espera ${limit.retryAfterSeconds} segundos.`,
    };
  }

  const admin = await prisma.adminUser.findUnique({ where: { email: parsed.data.email } });
  const valid = admin?.active ? await verifyPassword(parsed.data.password, admin.passwordHash) : false;

  if (!admin || !valid) {
    await prisma.auditLog.create({
      data: {
        actor: parsed.data.email,
        action: "auth.login_failed",
        entity: "AdminUser",
        detail: JSON.stringify({ ip }),
      },
    });
    return { ok: false, message: "Credenciales incorrectas." };
  }

  await prisma.adminUser.update({
    where: { id: admin.id },
    data: { lastLoginAt: new Date() },
  });
  await createSession(admin.id, headerStore.get("user-agent"));
  await logAudit({ actor: admin.email, action: "auth.login", entity: "AdminUser", entityId: admin.id });

  redirect("/admin");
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
    revalidatePath("/catalogo");
    revalidatePath(`/producto/${data.slug}`);
    return { ok: true, message: "Producto actualizado." };
  }

  const created = await prisma.product.create({ data });
  await logAudit({ actor: session.email, action: "product.create", entity: "Product", entityId: created.id, detail: { slug: created.slug } });
  revalidatePath("/admin/productos");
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
