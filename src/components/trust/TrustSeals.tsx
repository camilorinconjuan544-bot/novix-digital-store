import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";

type Seal = {
  icon: IconName;
  title: string;
  href: string;
  cta: string;
};

const SEALS: Seal[] = [
  {
    icon: "users",
    title: "Pago validado por una persona",
    href: "/faq",
    cta: "Cómo funciona",
  },
  {
    icon: "eye",
    title: "Folio consultable",
    href: "/pedido",
    cta: "Consultar",
  },
  {
    icon: "tag",
    title: "Condiciones en cada ficha",
    href: "/catalogo",
    cta: "Ver catálogo",
  },
  {
    icon: "lock",
    title: "Nunca pedimos contraseñas",
    href: "/faq",
    cta: "Leer FAQ",
  },
];

export function TrustSeals({
  className,
  showHeader = true,
}: {
  className?: string;
  showHeader?: boolean;
}) {
  return (
    <div className={className}>
      <div className="border border-line bg-[#0A0810]">
        {showHeader && (
          <div className="flex flex-col gap-3 border-b border-line p-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-acid">
                Confianza verificable
              </p>
              <p className="mt-1 text-sm leading-relaxed text-bone/55">
                Cuatro cosas que puedes comprobar. Sin activación inmediata ni soporte 24/7.
              </p>
            </div>
            <ButtonLink href="/pedido" size="sm" icon="arrowRight" className="shrink-0">
              Consultar folio
            </ButtonLink>
          </div>
        )}
        <div className="grid grid-cols-2 gap-px bg-line lg:grid-cols-4">
          {SEALS.map((seal) => (
            <Link
              key={seal.title}
              href={seal.href}
              className="group flex items-center gap-3 bg-[#0A0810] p-4 transition hover:bg-[#100C18]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-line text-acid transition group-hover:border-acid/50">
                <Icon name={seal.icon} size={16} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.78rem] font-semibold leading-tight text-bone">
                  {seal.title}
                </span>
                <span className="mt-1 inline-flex items-center gap-1 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-acid">
                  {seal.cta}
                  <Icon name="arrowRight" size={10} />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
