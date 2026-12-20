"use client";

import { useActionState, useState } from "react";
import { loginAction, type ActionState } from "@/app/admin/actions";
import { Icon } from "@/components/ui/Icon";

const INPUT =
  "mt-2 h-11 w-full border-0 border-b border-line bg-transparent px-0 text-sm text-bone outline-none transition placeholder:text-bone/25 focus:border-bone";

const LABEL =
  "flex items-center justify-between font-mono text-[0.5rem] uppercase tracking-[0.16em] text-bone/45";

export function LoginForm() {
  const [state, action, pending] = useActionState<ActionState, FormData>(loginAction, null);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={action} className="space-y-6">
      <div>
        <label htmlFor="email" className={LABEL}>
          <span>Correo</span>
          <span>01</span>
        </label>
        <input
          id="email"
          type="email"
          name="email"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          required
          autoFocus={!state?.otpRequired}
          placeholder="admin@novix.store"
          className={INPUT}
        />
      </div>

      <div>
        <label htmlFor="password" className={LABEL}>
          <span>Contraseña</span>
          <span>02</span>
        </label>
        <div className="relative">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            name="password"
            autoComplete="current-password"
            required
            placeholder="••••••••••"
            className={`${INPUT} pr-10`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
            aria-pressed={showPassword}
            className="absolute bottom-0 right-0 flex h-11 w-9 items-center justify-center text-bone/35 transition hover:text-bone"
          >
            <Icon name={showPassword ? "eyeOff" : "eye"} size={15} />
          </button>
        </div>
      </div>

      {state?.otpRequired && (
        <div>
          <label htmlFor="otp" className={LABEL}>
            <span>Código de verificación</span>
            <span>03</span>
          </label>
          <input
            id="otp"
            type="text"
            name="otp"
            inputMode="numeric"
            autoComplete="one-time-code"
            autoFocus
            required
            maxLength={11}
            placeholder="123 456"
            className={`${INPUT} font-mono tracking-[0.3em]`}
          />
          <span className="mt-2 block text-[0.68rem] text-bone/40">
            De tu app autenticadora, o un código de respaldo.
          </span>
        </div>
      )}

      {state && !state.ok && (
        <div
          role="alert"
          className="flex items-start gap-2 border border-red-500/30 bg-red-500/5 px-3 py-2.5 text-[0.75rem] leading-relaxed text-red-600"
        >
          <Icon name="alert" size={14} className="mt-0.5 shrink-0" />
          <span>{state.message}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        aria-busy={pending}
        className="group flex h-12 w-full items-center justify-between bg-bone px-4 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-void transition hover:bg-bone/90 disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? "Verificando…" : "Entrar al panel"}
        {!pending && (
          <Icon
            name="arrowRight"
            size={15}
            className="text-acid transition-transform duration-300 group-hover:translate-x-0.5"
          />
        )}
      </button>

      <p className="flex items-center justify-center gap-1.5 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-bone/25">
        <Icon name="lock" size={10} />
        Sesión cifrada · cookie httpOnly
      </p>
    </form>
  );
}
