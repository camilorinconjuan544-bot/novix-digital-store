"use client";

import { useActionState } from "react";
import { loginAction, type ActionState } from "@/app/admin/actions";
import { Icon } from "@/components/ui/Icon";

export function LoginForm() {
  const [state, action, pending] = useActionState<ActionState, FormData>(loginAction, null);

  return (
    <form action={action} className="space-y-4">
      <label className="block">
        <span className="mb-1.5 block font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/45">
          Correo
        </span>
        <input
          type="email"
          name="email"
          autoComplete="username"
          required
          placeholder="admin@novix.store"
          className="chamfer-sm h-11 w-full border border-line bg-void px-3 text-sm outline-none transition focus:border-acid/60"
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/45">
          Contraseña
        </span>
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          required
          placeholder="••••••••••"
          className="chamfer-sm h-11 w-full border border-line bg-void px-3 text-sm outline-none transition focus:border-acid/60"
        />
      </label>

      {state?.otpRequired && (
        <label className="block">
          <span className="mb-1.5 block font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/45">
            Código de verificación
          </span>
          <input
            type="text"
            name="otp"
            inputMode="numeric"
            autoComplete="one-time-code"
            autoFocus
            required
            maxLength={11}
            placeholder="123 456"
            className="chamfer-sm h-11 w-full border border-line bg-void px-3 font-mono text-sm tracking-[0.3em] outline-none transition focus:border-acid/60"
          />
          <span className="mt-1.5 block text-[0.65rem] text-bone/40">
            De tu app autenticadora, o un código de respaldo.
          </span>
        </label>
      )}

      {state && !state.ok && (
        <p role="alert" className="border border-red-500/40 bg-red-500/10 px-3 py-2 text-[0.75rem] text-red-300">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="chamfer-sm flex h-12 w-full items-center justify-center gap-2 bg-acid font-semibold uppercase tracking-[0.16em] text-void transition hover:bg-[#c8ff2e] disabled:opacity-60"
      >
        {pending ? "Verificando…" : "Entrar al panel"}
        {!pending && <Icon name="arrowRight" size={15} />}
      </button>
      <p className="text-center font-mono text-[0.55rem] uppercase tracking-[0.1em] text-bone/25">
        Acceso restringido · Sesión cifrada en cookie httpOnly
      </p>
    </form>
  );
}
