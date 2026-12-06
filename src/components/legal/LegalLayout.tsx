import Link from "next/link";
import type { ReactNode } from "react";

export function LegalLayout({
  title,
  eyebrow,
  updated,
  intro,
  sections,
  children,
}: {
  title: string;
  eyebrow: string;
  updated: string;
  intro: string;
  sections: { id: string; title: string }[];
  children: ReactNode;
}) {
  return (
    <div className="container-nx max-w-5xl py-10 md:py-14">
      <nav
        aria-label="Ruta de navegación"
        className="mb-6 flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/35"
      >
        <Link href="/" className="transition hover:text-bone">
          Inicio
        </Link>
        <span>/</span>
        <span className="text-bone/70">{eyebrow}</span>
      </nav>
      <span className="eyebrow text-acid">{eyebrow}</span>
      <h1 className="display mt-3 text-[clamp(2.4rem,6vw,4.2rem)] text-bone">{title}</h1>
      <p className="mt-3 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-bone/30">
        Última actualización: {updated}
      </p>
      <p className="mt-6 max-w-2xl text-sm leading-relaxed text-bone/55">{intro}</p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[220px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="mb-3 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-bone/30">
            Contenido
          </p>
          <ol className="space-y-1.5">
            {sections.map((section, index) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="flex gap-2 text-[0.75rem] leading-snug text-bone/40 transition hover:text-acid"
                >
                  <span className="font-mono text-[0.6rem] text-bone/20">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </aside>
        <article className="space-y-8">{children}</article>
      </div>
    </div>
  );
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line pt-6">
      <h2 className="font-display text-xl uppercase tracking-wide text-bone">{title}</h2>
      <div className="mt-3 space-y-3 text-[0.85rem] leading-relaxed text-bone/55">{children}</div>
    </section>
  );
}
