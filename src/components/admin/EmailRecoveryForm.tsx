"use client";

import { useActionState, useState } from "react";
import {
  requestEmailCodeAction,
  resetPasswordWithEmailCodeAction,
  type EmailCodeState,
  type RecoveryState,
} from "@/app/admin/actions";
import { Icon } from "@/components/ui/Icon";

const ERROR_ID = "email-recovery-error";
const INPUT =
  "chamfer-sm h-11 w-full border border-line bg-void px-3 text-sm outline-none transition focus:border-acid/60";
const LABEL = "mb-1.5 block font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/45";

export function EmailRecoveryForm() {
  const [email, setEmail] = useState("");
  const [step, setStep] = useState<"email" | "verify">("email");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [requestState, requestAction, requesting] = useActionState<EmailCodeState, FormData>(
    requestEmailCodeAction,
    null,
  );
  const [resetState, resetAction, resetting] = useActionState<RecoveryState, FormData>(
    resetPasswordWithEmailCodeAction,
    null,
  );

  const handleRequest = async (formData: FormData) => {
    setStep("verify");
    await requestAction(formData);
  };

  const requestFailed = Boolean(requestState && !requestState.ok);
  const resetFailed = Boolean(resetState && !resetState.ok);

  return (
    <div className="space-y-4">
      {step === "email" ? (
        <form action={handleRequest} className="space-y-4">
          <label className="block">
            <span className={LABEL}>Correo del administrador</span>
            <input
              type="email"
              name="email"
              autoComplete="username"
              required
              autoFocus
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@novix.store"
              aria-invalid={requestFailed || undefined}
              className={INPUT}
            />
            <span className="mt-1.5 block text-[0.65rem] leading-relaxed text-bone/40">
              Te enviamos un código de 6 dígitos que vence en 10 minutos.
            </span>
          </label>

          {requestFailed && (
            <p
              id={ERROR_ID}
              role="alert"
              className="border border-red-500/40 bg-red-500/10 px-3 py-2 text-[0.75rem] leading-relaxed text-red-300"
            >
              {requestState?.message}
            </p>
          )}

          <button
            type="submit"
            disabled={requesting}
            className="chamfer-sm flex h-12 w-full items-center justify-center gap-2 bg-acid font-semibold uppercase tracking-[0.16em] text-void transition hover:bg-[#c8ff2e] disabled:opacity-60"
          >
            {requesting ? "Enviando…" : "Enviar código a mi correo"}
            {!requesting && <Icon name="mail" size={15} />}
          </button>
        </form>
      ) : (
        <form action={resetAction} className="space-y-4">
          <input type="hidden" name="email" value={email} />

          <div
            role="status"
            className={`px-3 py-2 text-[0.72rem] leading-relaxed ${
              requestState?.delivered === false
                ? "border border-amber-400/40 bg-amber-400/10 text-amber-200"
                : "border border-acid/30 bg-acid/[0.06] text-acid"
            }`}
          >
            {requestState?.message}
          </div>

          <label className="block">
            <span className={LABEL}>Código de 6 dígitos</span>
            <input
              type="text"
              name="code"
              inputMode="numeric"
              autoComplete="one-time-code"
              required
              autoFocus
              maxLength={6}
              value={code}
              onChange={(event) => setCode(event.target.value.replace(/\D/g, ""))}
              placeholder="123456"
              aria-invalid={resetFailed || undefined}
              aria-describedby={resetFailed ? ERROR_ID : undefined}
              className={`${INPUT} text-center font-mono text-lg tracking-[0.5em]`}
            />
            <span className="mt-1.5 block text-[0.65rem] leading-relaxed text-bone/40">
              {requestState?.delivered === false ? (
                <>
                  Código generado para <span className="text-bone/70">{email}</span>, sin envío
                  por correo. Usa el log del servidor o un código guardado.
                </>
              ) : (
                <>
                  Código enviado a <span className="text-bone/70">{email}</span>. Revisa también
                  el correo no deseado.
                </>
              )}
            </span>
          </label>

          <label className="block">
            <span className={LABEL}>Contraseña nueva</span>
            <span className="relative block">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="new-password"
                required
                minLength={10}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Mínimo 10 caracteres"
                aria-invalid={resetFailed || undefined}
                aria-describedby={resetFailed ? ERROR_ID : undefined}
                className={`${INPUT} pr-20`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-pressed={showPassword}
                aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                className="absolute inset-y-0 right-0 px-3 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-bone/40 transition hover:text-bone"
              >
                {showPassword ? "Ocultar" : "Ver"}
              </button>
            </span>
          </label>

          <label className="block">
            <span className={LABEL}>Repite la contraseña</span>
            <input
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              autoComplete="new-password"
              required
              value={confirm}
              onChange={(event) => setConfirm(event.target.value)}
              placeholder="••••••••••"
              aria-invalid={resetFailed || undefined}
              aria-describedby={resetFailed ? ERROR_ID : undefined}
              className={INPUT}
            />
          </label>

          {resetFailed && (
            <p
              id={ERROR_ID}
              role="alert"
              className="border border-red-500/40 bg-red-500/10 px-3 py-2 text-[0.75rem] leading-relaxed text-red-300"
            >
              {resetState?.message}
            </p>
          )}

          <button
            type="submit"
            disabled={resetting}
            className="chamfer-sm flex h-12 w-full items-center justify-center gap-2 bg-acid font-semibold uppercase tracking-[0.16em] text-void transition hover:bg-[#c8ff2e] disabled:opacity-60"
          >
            {resetting ? "Guardando…" : "Cambiar contraseña"}
            {!resetting && <Icon name="check" size={15} />}
          </button>

          <button
            type="button"
            onClick={() => {
              setStep("email");
              setCode("");
            }}
            className="w-full font-mono text-[0.55rem] uppercase tracking-[0.1em] text-bone/35 transition hover:text-bone"
          >
            Pedir otro código
          </button>
        </form>
      )}
    </div>
  );
}
