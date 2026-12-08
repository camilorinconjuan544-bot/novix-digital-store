"use client";

import { useActionState, useState } from "react";
import { recoverPasswordAction, type RecoveryState } from "@/app/admin/actions";
import { Icon } from "@/components/ui/Icon";

const ERROR_ID = "recovery-error";
const INPUT =
  "chamfer-sm h-11 w-full border border-line bg-void px-3 text-sm outline-none transition focus:border-acid/60";
const LABEL = "mb-1.5 block font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/45";

export function RecoveryForm() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [state, action, pending] = useActionState<RecoveryState, FormData>(recoverPasswordAction, null);

  const failed = Boolean(state && !state.ok);

  return (
    <form action={action} className="space-y-4">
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
          aria-invalid={failed || undefined}
          aria-describedby={failed ? ERROR_ID : undefined}
          className={INPUT}
        />
      </label>

      <label className="block">
        <span className={LABEL}>Código de recuperación</span>
        <input
          type="text"
          name="code"
          autoComplete="one-time-code"
          spellCheck={false}
          required
          maxLength={19}
          value={code}
          onChange={(event) => setCode(event.target.value.toUpperCase())}
          placeholder="A1B2-C3D4-E5F6-7890"
          aria-invalid={failed || undefined}
          aria-describedby={failed ? ERROR_ID : undefined}
          className={`${INPUT} font-mono tracking-[0.18em]`}
        />
        <span className="mt-1.5 block text-[0.65rem] leading-relaxed text-bone/40">
          Uno de los códigos que guardaste en Seguridad. Cada código funciona una sola vez.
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
            aria-invalid={failed || undefined}
            aria-describedby={failed ? ERROR_ID : undefined}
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
          aria-invalid={failed || undefined}
          aria-describedby={failed ? ERROR_ID : undefined}
          className={INPUT}
        />
      </label>

      {failed && (
        <p
          id={ERROR_ID}
          role="alert"
          className="border border-red-500/40 bg-red-500/10 px-3 py-2 text-[0.75rem] text-red-300"
        >
          {state?.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="chamfer-sm flex h-12 w-full items-center justify-center gap-2 bg-acid font-semibold uppercase tracking-[0.16em] text-void transition hover:bg-[#c8ff2e] disabled:opacity-60"
      >
        {pending ? "Comprobando…" : "Cambiar contraseña"}
        {!pending && <Icon name="arrowRight" size={15} />}
      </button>

      <p className="text-center text-[0.65rem] leading-relaxed text-bone/35">
        Al cambiarla se cierran todas las sesiones abiertas. El segundo factor sigue activo: si
        también perdiste el teléfono, usa otro código de recuperación al entrar.
      </p>
    </form>
  );
}
