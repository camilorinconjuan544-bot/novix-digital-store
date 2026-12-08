"use client";

import { useActionState, useState } from "react";
import {
  changePasswordAction,
  disableTotpAction,
  enableTotpAction,
  generateRecoveryCodesAction,
  logoutEverywhereAction,
  regenerateBackupCodesAction,
  revokeSessionAction,
  startTotpSetupAction,
  type SecurityState,
} from "@/app/admin/actions";
import { Icon } from "@/components/ui/Icon";

const INPUT =
  "chamfer-sm h-11 w-full border border-line bg-void px-3 text-sm outline-none transition focus:border-acid/60";
const LABEL = "mb-1.5 block font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/45";
const CARD = "border border-line bg-surface/40 p-5 md:p-6";
const BUTTON =
  "chamfer-sm inline-flex h-10 items-center justify-center gap-2 border border-acid/50 bg-acid/10 px-4 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-acid transition hover:bg-acid/20 disabled:opacity-50";
const DANGER =
  "chamfer-sm inline-flex h-10 items-center justify-center gap-2 border border-red-500/40 bg-red-500/10 px-4 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-red-300 transition hover:bg-red-500/20";

function Feedback({ state }: { state: SecurityState }) {
  if (!state) return null;
  return (
    <p
      role="status"
      className={
        state.ok
          ? "border border-acid/40 bg-acid/10 px-3 py-2 text-[0.75rem] text-acid"
          : "border border-red-500/40 bg-red-500/10 px-3 py-2 text-[0.75rem] text-red-300"
      }
    >
      {state.message}
    </p>
  );
}

function BackupCodes({ codes }: { codes?: string[] }) {
  if (!codes?.length) return null;
  return (
    <div className="border border-acid/40 bg-acid/[0.06] p-3">
      <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-acid">
        Guárdalos ahora: no se vuelven a mostrar
      </p>
      <div className="mt-2 grid grid-cols-2 gap-1 font-mono text-xs text-bone">
        {codes.map((code) => (
          <span key={code}>{code}</span>
        ))}
      </div>
    </div>
  );
}

export function SecuritySettings({
  enabled,
  pendingSecret,
  backupCodesRemaining,
  recoveryCodesRemaining,
  recoveryCodesTotal,
  recoveryCodesGeneratedAt,
  recoveryMigrationPending,
  lastLoginAt,
  sessions,
}: {
  enabled: boolean;
  pendingSecret: string | null;
  backupCodesRemaining: number;
  recoveryCodesRemaining: number;
  recoveryCodesTotal: number;
  recoveryCodesGeneratedAt: string | null;
  recoveryMigrationPending: boolean;
  lastLoginAt: string | null;
  sessions: Array<{
    id: string;
    device: string;
    startedAt: string;
    expiresAt: string;
    current: boolean;
  }>;
}) {
  const [setup, setSetup] = useState<SecurityState>(null);
  const [generating, setGenerating] = useState(false);
  const [enableState, enableAction, enabling] = useActionState<SecurityState, FormData>(enableTotpAction, null);
  const [disableState, disableAction, disabling] = useActionState<SecurityState, FormData>(disableTotpAction, null);
  const [codesState, codesAction, regenerating] = useActionState<SecurityState, FormData>(
    regenerateBackupCodesAction,
    null,
  );
  const [passwordState, passwordAction, savingPassword] = useActionState<SecurityState, FormData>(
    changePasswordAction,
    null,
  );
  const [recoveryState, recoveryAction, generatingRecovery] = useActionState<SecurityState, FormData>(
    generateRecoveryCodesAction,
    null,
  );
  const [copied, setCopied] = useState<"idle" | "ok" | "error">("idle");

  const secret = setup?.ok ? setup.secret ?? pendingSecret : pendingSecret;

  return (
    <div className="space-y-6">
      <section className={CARD}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-mono text-sm font-bold uppercase tracking-[0.12em] text-bone">
              Verificación en dos pasos
            </h2>
            <p className="mt-1 text-[0.78rem] leading-relaxed text-bone/50">
              Códigos de 6 dígitos generados en tu teléfono. Funciona sin internet.
            </p>
          </div>
          <span
            className={
              enabled
                ? "border border-acid/50 bg-acid/10 px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-acid"
                : "border border-bone/20 bg-bone/5 px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-bone/40"
            }
          >
            {enabled ? "Activa" : "Inactiva"}
          </span>
        </div>

        {!enabled && (
          <div className="mt-5 space-y-4">
            {!secret ? (
              <form
                action={async () => {
                  setGenerating(true);
                  setSetup(await startTotpSetupAction());
                  setGenerating(false);
                }}
              >
                <button type="submit" disabled={generating} className={BUTTON}>
                  <Icon name="shield" size={14} />
                  {generating ? "Generando…" : "Generar secreto"}
                </button>
              </form>
            ) : (
              <>
                <div className="border border-line bg-void p-3">
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-bone/40">
                    Clave manual (elige "introducir clave" en tu app)
                  </p>
                  <p className="mt-1.5 break-all font-mono text-sm tracking-[0.16em] text-bone">{secret}</p>
                </div>
                <form action={enableAction} className="space-y-3">
                  <label className="block">
                    <span className={LABEL}>Código de 6 dígitos</span>
                    <input
                      name="otp"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      required
                      maxLength={6}
                      placeholder="123456"
                      className={`${INPUT} font-mono tracking-[0.3em]`}
                    />
                  </label>
                  <Feedback state={enableState} />
                  <button type="submit" disabled={enabling} className={BUTTON}>
                    {enabling ? "Verificando…" : "Activar"}
                  </button>
                </form>
              </>
            )}
            <Feedback state={setup} />
          </div>
        )}

        {enabled && (
          <div className="mt-5 space-y-5">
            <p className="text-[0.78rem] text-bone/50">
              Códigos de respaldo disponibles:{" "}
              <span className="font-mono text-bone">{backupCodesRemaining}</span>
            </p>

            <form action={codesAction} className="space-y-3 border-t border-line/60 pt-4">
              <label className="block max-w-sm">
                <span className={LABEL}>Contraseña para regenerar códigos</span>
                <input type="password" name="password" required autoComplete="current-password" className={INPUT} />
              </label>
              <Feedback state={codesState} />
              <BackupCodes codes={codesState?.ok ? codesState.backupCodes : undefined} />
              <button type="submit" disabled={regenerating} className={BUTTON}>
                <Icon name="refresh" size={14} />
                {regenerating ? "Generando…" : "Regenerar códigos"}
              </button>
            </form>

            <form action={disableAction} className="space-y-3 border-t border-line/60 pt-4">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-bone/40">
                Desactivar (requiere contraseña y código)
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className={LABEL}>Contraseña</span>
                  <input type="password" name="password" required autoComplete="current-password" className={INPUT} />
                </label>
                <label className="block">
                  <span className={LABEL}>Código</span>
                  <input name="otp" required maxLength={11} inputMode="numeric" className={`${INPUT} font-mono`} />
                </label>
              </div>
              <Feedback state={disableState} />
              <button type="submit" disabled={disabling} className={DANGER}>
                Desactivar 2FA
              </button>
            </form>
          </div>
        )}
      </section>

      <section className={CARD}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-mono text-sm font-bold uppercase tracking-[0.12em] text-bone">
              Códigos de recuperación
            </h2>
            <p className="mt-1 text-[0.78rem] leading-relaxed text-bone/50">
              Si olvidas la contraseña, con un código entras y pones una nueva. Cada código sirve
              una sola vez y también salta el segundo factor.
            </p>
          </div>
          <span
            className={
              recoveryCodesRemaining > 0
                ? "border border-acid/50 bg-acid/10 px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-acid"
                : "border border-amber-400/40 bg-amber-400/10 px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-amber-200"
            }
          >
            {recoveryCodesRemaining > 0 ? `${recoveryCodesRemaining} disponibles` : "Sin códigos"}
          </span>
        </div>

        {recoveryMigrationPending ? (
          <p className="mt-4 border border-amber-400/40 bg-amber-400/10 px-3 py-2 text-[0.75rem] text-amber-200">
            Falta aplicar la migración de la base de datos. Ejecuta <span className="font-mono">npm run db:deploy</span>.
          </p>
        ) : (
          recoveryCodesRemaining === 0 && (
            <p className="mt-4 border border-amber-400/40 bg-amber-400/10 px-3 py-2 text-[0.75rem] leading-relaxed text-amber-200">
              No te quedan códigos. Si olvidas la contraseña tendrías que restablecerla desde la base
              de datos: genera códigos ahora y guárdalos fuera del panel.
            </p>
          )
        )}

        {recoveryCodesGeneratedAt && (
          <p className="mt-3 text-[0.7rem] text-bone/35">
            Última generación: {recoveryCodesGeneratedAt}
            {recoveryCodesTotal > recoveryCodesRemaining
              ? ` · ${recoveryCodesTotal - recoveryCodesRemaining} ya usado(s)`
              : ""}
          </p>
        )}

        {recoveryState?.recoveryCodes?.length ? (
          <div className="mt-4 border border-acid/40 bg-acid/[0.06] p-3">
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-acid">
              Guárdalos ahora: no se vuelven a mostrar
            </p>
            <div className="mt-2 grid grid-cols-1 gap-1 font-mono text-xs text-bone sm:grid-cols-2">
              {recoveryState.recoveryCodes.map((code) => (
                <span key={code}>{code}</span>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                className={BUTTON}
                onClick={async () => {
                  const text = recoveryState.recoveryCodes?.join("\n") ?? "";
                  try {
                    await navigator.clipboard.writeText(text);
                    setCopied("ok");
                  } catch {
                    setCopied("error");
                  }
                }}
              >
                <Icon name="copy" size={14} />
                {copied === "ok" ? "Copiado" : copied === "error" ? "Copia manual" : "Copiar"}
              </button>
              <button
                type="button"
                className={BUTTON}
                onClick={() => {
                  const codes = recoveryState.recoveryCodes ?? [];
                  const text = [
                    "NØVIX · códigos de recuperación",
                    "Cada código sirve una sola vez.",
                    "",
                    ...codes,
                  ].join("\n");
                  const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
                  const anchor = document.createElement("a");
                  anchor.href = url;
                  anchor.download = "novix-codigos-recuperacion.txt";
                  anchor.click();
                  URL.revokeObjectURL(url);
                }}
              >
                <Icon name="download" size={14} />
                Descargar
              </button>
            </div>
          </div>
        ) : null}

        <form action={recoveryAction} className="mt-4 flex flex-wrap items-end gap-3">
          <label className="block min-w-[220px] flex-1">
            <span className={LABEL}>Contraseña actual</span>
            <input
              type="password"
              name="currentPassword"
              required
              autoComplete="current-password"
              className={INPUT}
            />
          </label>
          <button type="submit" disabled={generatingRecovery} className={BUTTON}>
            <Icon name="shield" size={14} />
            {generatingRecovery ? "Generando…" : "Generar códigos nuevos"}
          </button>
        </form>
        <div className="mt-3">
          <Feedback state={recoveryState} />
        </div>
      </section>

      <section className={CARD}>
        <h2 className="font-mono text-sm font-bold uppercase tracking-[0.12em] text-bone">Contraseña</h2>
        <p className="mt-1 text-[0.78rem] leading-relaxed text-bone/50">
          Al cambiarla se cierran las demás sesiones abiertas.
        </p>
        <form action={passwordAction} className="mt-4 space-y-3">
          <label className="block">
            <span className={LABEL}>Contraseña actual</span>
            <input type="password" name="currentPassword" required autoComplete="current-password" className={INPUT} />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className={LABEL}>Nueva contraseña</span>
              <input type="password" name="newPassword" required minLength={10} autoComplete="new-password" className={INPUT} />
            </label>
            <label className="block">
              <span className={LABEL}>Confirmar</span>
              <input type="password" name="confirmPassword" required minLength={10} autoComplete="new-password" className={INPUT} />
            </label>
          </div>
          <Feedback state={passwordState} />
          <button type="submit" disabled={savingPassword} className={BUTTON}>
            {savingPassword ? "Guardando…" : "Cambiar contraseña"}
          </button>
        </form>
      </section>

      <section className={CARD}>
        <h2 className="font-mono text-sm font-bold uppercase tracking-[0.12em] text-bone">Sesiones</h2>
        <p className="mt-1 text-[0.78rem] leading-relaxed text-bone/50">
          {lastLoginAt ? `Último acceso: ${lastLoginAt}. ` : ""}Cierra el acceso en cualquier
          dispositivo que no reconozcas.
        </p>

        <ul className="mt-4 divide-y divide-line/60 border border-line">
          {sessions.map((entry) => (
            <li
              key={entry.id}
              className="flex flex-wrap items-center justify-between gap-3 px-3 py-2.5"
            >
              <div className="min-w-0">
                <p className="flex items-center gap-2 text-[0.8rem] text-bone">
                  {entry.device}
                  {entry.current && (
                    <span className="border border-acid/40 bg-acid/10 px-1.5 py-0.5 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-acid">
                      esta sesión
                    </span>
                  )}
                </p>
                <p className="mt-0.5 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-bone/35">
                  Inició {entry.startedAt} · vence {entry.expiresAt}
                </p>
              </div>
              {!entry.current && (
                <form action={revokeSessionAction}>
                  <input type="hidden" name="sessionId" value={entry.id} />
                  <button type="submit" className={DANGER}>
                    Cerrar
                  </button>
                </form>
              )}
            </li>
          ))}
          {sessions.length === 0 && (
            <li className="px-3 py-2.5 text-[0.78rem] text-bone/40">No hay sesiones activas.</li>
          )}
        </ul>

        <form action={logoutEverywhereAction} className="mt-4">
          <button type="submit" className={DANGER}>
            <Icon name="logout" size={14} />
            Cerrar las demás sesiones
          </button>
        </form>
      </section>
    </div>
  );
}
