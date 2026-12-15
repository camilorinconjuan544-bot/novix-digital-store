import Link from "next/link";
import { MascotSignal } from "@/components/brand/MascotSignal";
import { Icon } from "@/components/ui/Icon";

export default function NotFound() {
  return (
    <div className="container-nx flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      <p className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-acid">Error 404</p>
      <h1 className="display mt-4 text-[clamp(3.4rem,10vw,7rem)] leading-none text-bone">
        FUERA
        <br />
        <span className="text-neon">DE ÓRBITA.</span>
      </h1>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-bone/50">
        La página que buscas no existe o cambió de lugar. El catálogo sigue abierto.
      </p>
      <MascotSignal className="mt-8 h-56 w-auto" label="NØVA, mascota de NØVIX" />
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="chamfer-sm flex h-11 items-center gap-2 bg-acid px-6 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-bone">
          Volver al inicio
          <Icon name="arrowRight" size={14} />
        </Link>
        <Link href="/catalogo" className="chamfer-sm flex h-11 items-center gap-2 border border-line px-6 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-bone/70 transition hover:border-bone/40 hover:text-bone">
          Ver catálogo
        </Link>
      </div>
    </div>
  );
}
