"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { loginAction, type ActionState } from "@/app/admin/actions";
import { Icon } from "@/components/ui/Icon";

const ERROR_ID = "login-error";
const OTP_HINT_ID = "login-otp-hint";
const INPUT =
  "chamfer-sm h-11 w-full border border-line bg-void px-3 text-sm outline-none transition focus:border-acid/60";
const LABEL = "mb-1.5 block font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/45";

export function LoginForm({ next }: { next?: string | null }) {
  // Controlados: React 19 vacía los campos no controlados al terminar cada
  // acción, y en el paso del código el usuario no debe reescribir nada.
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [capsLock, setCapsLock] = useState(false);
  const [state, action, pending] = useActionState<ActionState, FormData>(loginAction, null);

  const failed = Boolean(state && !state.ok);
  const challenge = state?.challenge ?? null;
  const otpStep = Boolean(state?.otpRequired && challenge);

  const trackCapsLock = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (typeof event.getModifierState === "function") {
      setCapsLock(event.getModifierState("CapsLock"));
    }
  };

  return (
    <form action={action} className="space-y-4">
      {next ? <input type="hidden" name="next" value={next} /> : null}

      {otpStep ? (
        <>
          <input type="hidden" name="challenge" value={challenge ?? ""} />
          <p className="flex items-center gap-2 border border-acid/30 bg-acid/[0.06] px-3 py-2 text-[0.75rem] text-acid">
            <Icon name="shield" size={14} />
            Contraseña verificada. Falta el segundo factor.
          </p>
          <label className="block">
            <span className={LABEL}>Código de verificación</span>
            <input
              type="text"
              name="otp"
              inputMode="text"
              autoComplete="one-time-code"
              autoCapitalize="characters"
              spellCheck={false}
              autoFocus
              required
              maxLength={19}
              placeholder="123456 o A1B2-C3D4-E5F6-7890"
              aria-describedby={OTP_HINT_ID}
              className={`${INPUT} font-mono tracking-[0.3em]`}
            />
            <span id={OTP_HINT_ID} className="mt-1.5 block text-[0.65rem] text-bone/40">
              De tu app autenticadora, un código de respaldo o uno de recuperación.
            </span>
          </label>
        </>
      ) : (
        <>
          <label className="block">
            <span className={LABEL}>Correo</span>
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
            <span className={LABEL}>Contraseña</span>
            <span className="relative block">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                onKeyDown={trackCapsLock}
                onKeyUp={trackCapsLock}
                placeholder="••••••••••"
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
            {capsLock && (
              <span className="mt-1.5 block text-[0.65rem] text-amber-300/80">
                Bloq Mayús está activo.
              </span>
            )}
          </label>

          <div className="flex justify-end">
            <Link
              href="/admin/recuperar"
              className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-bone/40 transition hover:text-acid"
            >
              ¿Perdiste la contraseña?
            </Link>
          </div>
        </>
      )}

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
        {pending ? "Verificando…" : otpStep ? "Confirmar código" : "Entrar al panel"}
        {!pending && <Icon name="arrowRight" size={15} />}
      </button>

      {otpStep ? (
        <Link
          href="/admin/login"
          className="block text-center font-mono text-[0.55rem] uppercase tracking-[0.1em] text-bone/30 transition hover:text-bone"
        >
          Usar otra cuenta
        </Link>
      ) : (
        <p className="text-center font-mono text-[0.55rem] uppercase tracking-[0.1em] text-bone/25">
          Acceso restringido · Sesión cifrada en cookie httpOnly
        </p>
      )}
    </form>
  );
}
