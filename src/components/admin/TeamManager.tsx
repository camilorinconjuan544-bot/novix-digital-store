"use client";

import { useActionState, useState } from "react";
import {
  createTeamMemberAction,
  updateTeamMemberAction,
  type TeamState,
} from "@/app/admin/actions";
import { Icon } from "@/components/ui/Icon";

const INPUT =
  "chamfer-sm h-11 w-full border border-line bg-void px-3 text-sm outline-none transition focus:border-acid/60";
const LABEL = "mb-1.5 block font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/45";

export type TeamMember = {
  id: string;
  name: string;
  email: string;
  role: string;
  active: boolean;
  twoFactor: boolean;
  lastLoginAt: string | null;
  createdAt: string;
};

const roleLabel = (role: string) => (role === "owner" ? "Propietario" : "Administrador");

function Feedback({ state }: { state: TeamState }) {
  if (!state) return null;
  return (
    <p
      role="status"
      className={`mt-2 px-3 py-2 text-[0.72rem] leading-relaxed ${
        state.ok
          ? "border border-acid/35 bg-acid/[0.07] text-acid"
          : "border border-red-500/40 bg-red-500/10 text-red-300"
      }`}
    >
      {state.message}
    </p>
  );
}

export function TeamManager({
  members,
  currentId,
}: {
  members: TeamMember[];
  currentId: string;
}) {
  return (
    <div className="space-y-8">
      <NewMemberCard />
      <div className="space-y-3">
        {members.map((member) => (
          <MemberRow key={member.id} member={member} isSelf={member.id === currentId} />
        ))}
      </div>
    </div>
  );
}

function NewMemberCard() {
  const [state, action, pending] = useActionState<TeamState, FormData>(createTeamMemberAction, null);
  const [password, setPassword] = useState("");

  const suggest = () => {
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
    const bytes = new Uint32Array(16);
    crypto.getRandomValues(bytes);
    setPassword(Array.from(bytes, (value) => alphabet[value % alphabet.length]).join(""));
  };

  return (
    <section className="border border-line bg-[#0A0810] p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-bone">
            Nuevo usuario
          </h2>
          <p className="mt-1 max-w-lg text-[0.75rem] leading-relaxed text-bone/45">
            Crea el acceso con una contraseña temporal y compártela por un canal privado. La persona
            puede cambiarla en Seguridad y activar su 2FA.
          </p>
        </div>
      </div>

      <form action={action} className="mt-4 grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className={LABEL}>Nombre</span>
          <input type="text" name="name" required maxLength={80} placeholder="Ana Martínez" className={INPUT} />
        </label>

        <label className="block">
          <span className={LABEL}>Correo</span>
          <input
            type="email"
            name="email"
            required
            autoComplete="off"
            placeholder="ana@novix.store"
            className={INPUT}
          />
        </label>

        <label className="block">
          <span className={LABEL}>Rol</span>
          <select name="role" defaultValue="admin" className={INPUT}>
            <option value="admin">Administrador · gestiona la tienda</option>
            <option value="owner">Propietario · además gestiona al equipo</option>
          </select>
        </label>

        <label className="block">
          <span className={`${LABEL} flex items-center justify-between`}>
            <span>Contraseña temporal</span>
            <button
              type="button"
              onClick={suggest}
              className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-bone/40 transition hover:text-acid"
            >
              Generar
            </button>
          </span>
          <input
            type="text"
            name="password"
            required
            minLength={10}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Mínimo 10 caracteres"
            className={`${INPUT} font-mono`}
          />
        </label>

        <div className="md:col-span-2">
          {state && <Feedback state={state} />}
          <button
            type="submit"
            disabled={pending}
            className="chamfer-sm mt-3 flex h-11 items-center justify-center gap-2 bg-acid px-5 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-void transition hover:bg-[#c8ff2e] disabled:opacity-60"
          >
            {pending ? "Creando…" : "Crear usuario"}
            {!pending && <Icon name="plus" size={14} />}
          </button>
        </div>
      </form>
    </section>
  );
}

function MemberRow({ member, isSelf }: { member: TeamMember; isSelf: boolean }) {
  const [state, action, pending] = useActionState<TeamState, FormData>(updateTeamMemberAction, null);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <section className="border border-line bg-[#0A0810] p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="flex items-center gap-2 text-sm text-bone">
            {member.name}
            {isSelf && (
              <span className="border border-acid/40 bg-acid/10 px-1.5 py-0.5 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-acid">
                tú
              </span>
            )}
            {!member.active && (
              <span className="border border-red-500/40 bg-red-500/10 px-1.5 py-0.5 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-red-300">
                desactivado
              </span>
            )}
          </p>
          <p className="mt-0.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-bone/35">
            {member.email} · {roleLabel(member.role)} · {member.twoFactor ? "2FA activo" : "sin 2FA"}
          </p>
          <p className="mt-1 text-[0.65rem] text-bone/30">
            {member.lastLoginAt ? `Último acceso ${member.lastLoginAt}` : "Nunca ha entrado"} · alta{" "}
            {member.createdAt}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <form action={action} className="flex items-center gap-2">
            <input type="hidden" name="id" value={member.id} />
            <input type="hidden" name="op" value="role" />
            <select
              name="role"
              defaultValue={member.role}
              aria-label={`Rol de ${member.name}`}
              className="chamfer-sm h-9 border border-line bg-void px-2 font-mono text-[0.58rem] uppercase tracking-[0.08em] text-bone/70"
            >
              <option value="admin">Administrador</option>
              <option value="owner">Propietario</option>
            </select>
            <button
              type="submit"
              disabled={pending}
              className="chamfer-sm h-9 border border-line px-3 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-bone/60 transition hover:border-acid/50 hover:text-acid disabled:opacity-50"
            >
              Cambiar rol
            </button>
          </form>

          <form action={action}>
            <input type="hidden" name="id" value={member.id} />
            <input type="hidden" name="op" value={member.active ? "deactivate" : "activate"} />
            <button
              type="submit"
              disabled={pending}
              className="chamfer-sm h-9 border border-line px-3 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-bone/60 transition hover:border-red-500/50 hover:text-red-300 disabled:opacity-50"
            >
              {member.active ? "Desactivar" : "Activar"}
            </button>
          </form>

          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            className="chamfer-sm h-9 border border-line px-3 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-bone/60 transition hover:border-acid/50 hover:text-acid"
          >
            Contraseña
          </button>
        </div>
      </div>

      {showPassword && (
        <form action={action} className="mt-3 flex flex-wrap items-end gap-2 border-t border-line pt-3">
          <input type="hidden" name="id" value={member.id} />
          <input type="hidden" name="op" value="password" />
          <label className="block flex-1">
            <span className={LABEL}>Contraseña nueva para {member.name}</span>
            <input
              type="text"
              name="password"
              required
              minLength={10}
              placeholder="Mínimo 10 caracteres"
              className={`${INPUT} font-mono`}
            />
          </label>
          <button
            type="submit"
            disabled={pending}
            className="chamfer-sm h-11 border border-acid/50 bg-acid/10 px-4 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-acid transition hover:bg-acid/20 disabled:opacity-50"
          >
            Guardar
          </button>
        </form>
      )}

      <Feedback state={state} />
    </section>
  );
}
