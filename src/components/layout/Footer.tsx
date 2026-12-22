import Link from "next/link";
import { Logo, Isotope } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { Marquee } from "@/components/ui/Marquee";
import { CONTACT_EMAIL, NAV_LINKS, SECONDARY_LINKS } from "@/lib/constants";
import { whatsappLink } from "@/lib/whatsapp";

const PAYMENTS = ["Bancolombia", "Nequi", "Daviplata", "WhatsApp"];

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-line bg-surface">
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px brand-gradient-line opacity-80" aria-hidden />
      <div className="border-b border-line bg-[#ff2e8b]/5">
        <Marquee
          items={["STREAMING", "MÚSICA", "ANIME", "DIGITAL", "COMBOS", "SIN LÍMITES"]}
          className="font-display text-2xl uppercase tracking-wide text-electric md:text-3xl"
          speed="slow"
        />
      </div>

      <div className="container-nx grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
        <div>
          <Logo variant="full" tone="light" className="w-56 text-bone" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-bone/50">
            Plataforma de entretenimiento digital con atención personalizada, información
            transparente y condiciones claras.
          </p>
          <div className="mt-6 flex items-center gap-2">
            {[
              { name: "instagram" as const, label: "Instagram" },
              { name: "tiktok" as const, label: "TikTok" },
              { name: "x" as const, label: "X" },
            ].map((social) => (
              <span
                key={social.label}
                className="flex h-9 w-9 cursor-default items-center justify-center border border-line text-bone/35"
                title={`${social.label} — enlace pendiente de configurar`}
                aria-label={`${social.label} (pendiente)`}
              >
                <Icon name={social.name} size={15} />
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="eyebrow mb-4 text-bone/35">Tienda</h3>
          <ul className="space-y-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-bone/60 transition hover:text-[#ff2e8b]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow mb-4 text-bone/35">Información</h3>
          <ul className="space-y-2.5">
            {SECONDARY_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-bone/60 transition hover:text-[#ff2e8b]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/admin" className="text-sm text-bone/30 transition hover:text-bone/60">
                Panel administrativo
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="eyebrow mb-4 text-bone/35">Contacto</h3>
          <a
            href={whatsappLink("support")}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 border border-line px-4 py-3 transition hover:border-[#ff2e8b]/50"
          >
            <Icon name="whatsapp" size={18} className="text-electric" />
            <span className="text-sm text-bone/80 group-hover:text-bone">WhatsApp Business</span>
            <Icon name="arrowUpRight" size={14} className="ml-auto text-bone/30" />
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-2 flex items-center gap-3 border border-line px-4 py-3 transition hover:border-[#22d3ee]/60"
          >
            <Icon name="mail" size={18} className="text-electric" />
            <span className="text-sm text-bone/80">{CONTACT_EMAIL}</span>
          </a>
          <div className="mt-6">
            <p className="eyebrow mb-3 text-bone/35">Medios de pago</p>
            <ul className="flex flex-wrap gap-2">
              {PAYMENTS.map((payment) => (
                <li
                  key={payment}
                  className="chamfer-sm border border-line px-2 py-1 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-bone/45"
                >
                  {payment}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-nx flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-bone/30">
            © {new Date().getFullYear()} NØVIX DIGITAL STORE · Todos los derechos reservados
          </p>
          <p className="max-w-xl font-mono text-[0.55rem] leading-relaxed tracking-[0.06em] text-bone/25">
            Las marcas mencionadas pertenecen a sus titulares. NØVIX no está afiliado, patrocinado
            ni respaldado por esas plataformas. Servicios sujetos a sus términos y a disponibilidad.
          </p>
          <div className="flex items-center gap-2 text-bone/25">
            <Isotope tone="light" className="h-4 w-4" />
            <span className="font-mono text-[0.55rem] uppercase tracking-[0.3em]">Colombia</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
