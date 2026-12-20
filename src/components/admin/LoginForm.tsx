"use client";

import { useActionState, useState } from "react";
import { loginAction, type ActionState } from "@/app/admin/actions";
import { Icon } from "@/components/ui/Icon";

const INPUT =
  "chamfer-sm h-11 w-full border border-line bg-void text-sm text-bone outline-none transition placeholder:text-bone/30 focus:border-acid/60 focus:ring-2 focus:ring-acid/10";

export function LoginForm() {
  const [state, action, pending] = useActionState<ActionState, FormData>(loginAction, null);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={action} className="space-y-4">
      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/45"
        >
          Correo
        </label>
        <div className="relative">
          <Icon
            name="mail"
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-bone/30"
          />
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
            className={`${INPUT} pl-10 pr-3`}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="password"
          className="mb-1.5 block font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/45"
        >
          Contraseña
        </label>
        <div className="relative">
          <Icon
            name="lock"
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-bone/30"
          />
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            name="password"
            autoComplete="current-password"
            required
            placeholder="••••••••••"
            className={`${INPUT} pl-10 pr-11`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
            aria-pressed={showPassword}
            className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-bone/35 transition hover:text-bone"
          >
            <Icon name={showPassword ? "eyeOff" : "eye"} size={15} />
          </button>
        </div>
      </div>

      {state?.otpRequired && (
        <div>
          <label
            htmlFor="otp"
            className="mb-1.5 block font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/45"
          >
            Código de verificación
          </label>
          <div className="relative">
            <Icon
              name="shield"
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-bone/30"
            />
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
              className={`${INPUT} pl-10 pr-3 font-mono tracking-[0.3em]`}
            />
          </div>
          <span className="mt-1.5 block text-[0.65rem] text-bone/40">
            De tu app autenticadora, o un código de respaldo.
          </span>
        </div>
      )}

      {state && !state.ok && (
        <div
          role="alert"
          className="flex items-start gap-2 border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-[0.75rem] leading-relaxed text-red-600"
        >
          <Icon name="alert" size={14} className="mt-0.5 shrink-0" />
          <span>{state.message}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        aria-busy={pending}
        className="group chamfer-sm flex h-12 w-full items-center justify-center gap-2 bg-acid font-semibold uppercase tracking-[0.16em] text-bone transition hover:bg-[#db2777] disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? "Verificando…" : "Entrar al panel"}
        {!pending && (
          <Icon name="arrowRight" size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" />
        )}
      </button>

      <p className="flex items-center justify-center gap-1.5 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-bone/25">
        <Icon name="lock" size={10} />
        Acceso restringido · Sesión cifrada en cookie httpOnly
      </p>
    </form>
  );
}
