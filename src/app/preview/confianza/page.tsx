import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "NØVIX — opciones de confianza",
  robots: { index: false, follow: false },
};

type Proof = {
  icon: IconName;
  title: string;
  text: string;
  href: string;
  cta: string;
};

const PROOFS: Proof[] = [
  {
    icon: "eye",
    title: "Folio consultable",
    text: "El estado real de tu pedido, sin llamadas ni promesas.",
    href: "/pedido/NX-0000",
    cta: "Ver ejemplo",
  },
  {
    icon: "users",
    title: "Pago validado por una persona",
    text: "El equipo revisa el comprobante antes de activar.",
    href: "/faq",
    cta: "Cómo funciona",
  },
  {
    icon: "tag",
    title: "Condiciones en cada ficha",
    text: "Modalidad, duración y entrega visibles antes de comprar.",
    href: "/catalogo",
    cta: "Ver catálogo",
  },
  {
    icon: "lock",
    title: "Nunca pedimos contraseñas",
    text: "No accedemos a tus cuentas de plataforma.",
    href: "/faq",
    cta: "Leer FAQ",
  },
];

const YES = [
  "Revisión humana antes de confirmar.",
  "Folio para consultar el estado.",
  "Modalidad, duración y condiciones visibles.",
  "Transferencia Bancolombia, Nequi/Daviplata o WhatsApp.",
  "Seguimiento por WhatsApp con tu folio.",
  "Nunca pedimos contraseñas.",
];

const NO = [
  "Activación instantánea.",
  "Soporte 24/7.",
  "Cargos ocultos.",
  "Acceso a tus cuentas.",
  "Promesas sin condiciones.",
];

type RouteStep = {
  icon: IconName;
  title: string;
  see: string;
  check: string;
};

const ROUTE: RouteStep[] = [
  {
    icon: "package",
    title: "Confirmas",
    see: "Recibes un folio y las instrucciones de pago.",
    check: "Folio en pantalla y correo.",
  },
  {
    icon: "card",
    title: "Validamos el pago",
    see: "Una persona revisa el comprobante y te confirma el monto.",
    check: "Monto y estado por WhatsApp.",
  },
  {
    icon: "bolt",
    title: "Activamos",
    see: "Te damos los pasos exactos, sin pedir tu contraseña.",
    check: "Instrucciones y soporte.",
  },
  {
    icon: "headset",
    title: "Seguimiento",
    see: "Te acompañamos por WhatsApp con tu folio.",
    check: "Estado actualizado en /pedido.",
  },
  {
    icon: "shield",
    title: "Condiciones",
    see: "Modalidad, duración y entrega visibles antes de comprar.",
    check: "Ficha del producto y términos.",
  },
];

type Seal = {
  icon: IconName;
  title: string;
  text: string;
  href: string;
  cta: string;
};

const SEALS: Seal[] = [
  {
    icon: "users",
    title: "Pago validado por una persona",
    text: "El equipo revisa antes de activar.",
    href: "/pedido/NX-0000",
    cta: "Ver ejemplo",
  },
  {
    icon: "eye",
    title: "Folio consultable",
    text: "El estado real de tu pedido, cuando quieras.",
    href: "/pedido/NX-0000",
    cta: "Consultar",
  },
  {
    icon: "tag",
    title: "Condiciones en cada ficha",
    text: "Modalidad, duración y entrega antes de comprar.",
    href: "/catalogo",
    cta: "Ver catálogo",
  },
  {
    icon: "lock",
    title: "Nunca pedimos contraseñas",
    text: "No accedemos a tus cuentas.",
    href: "/faq",
    cta: "Leer FAQ",
  },
];

function OptionLabel({ number, title, note }: { number: string; title: string; note: string }) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.24em] text-acid">
          Opción {number}
        </span>
        <span className="h-px flex-1 bg-line" />
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-bone/30">
          {note}
        </span>
      </div>
      <h2 className="display mt-3 text-2xl md:text-3xl">{title}</h2>
    </div>
  );
}

export default function TrustPreviewPage() {
  return (
    <main className="min-h-screen bg-void text-bone">
      <div className="mx-auto max-w-6xl px-5 py-10 md:py-14">
        <header className="border-b border-line pb-8">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.28em] text-acid">
            NØVIX · Confianza
          </p>
          <h1 className="display mt-3 max-w-4xl text-[clamp(2.4rem,6vw,4.4rem)] leading-none">
            Cuatro opciones para la sección de confianza
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-bone/55">
            La sección actual ya dice lo correcto, pero las tarjetas son afirmaciones sin prueba.
            Estas cuatro propuestas convierten la confianza en algo que el cliente puede verificar.
            Elige una y la integramos en la home.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Badge tone="acid">1 · Consulta tu pedido</Badge>
            <Badge tone="neon">2 · Lo que sí / Lo que no</Badge>
            <Badge tone="electric">3 · Ruta del pedido</Badge>
            <Badge tone="neutral">4 · Sellos con evidencia</Badge>
          </div>
        </header>

        <section className="mt-14">
          <OptionLabel number="01" title="Consulta tu pedido" note="Verificación en vivo" />
          <div className="mt-6 overflow-hidden border border-line bg-[#0A0810]">
            <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="p-6 md:p-10">
                <Badge tone="acid">La confianza se consulta</Badge>
                <h3 className="display mt-5 text-4xl leading-[0.95] md:text-5xl">
                  La confianza se consulta,
                  <br />
                  <span className="text-acid">no se promete.</span>
                </h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-bone/55">
                  No prometemos activación inmediata ni soporte 24/7. Prometemos un proceso claro,
                  con seguimiento humano y condiciones visibles.
                </p>
                <div className="mt-6 flex max-w-md flex-col gap-2 sm:flex-row">
                  <input
                    aria-label="Folio del pedido"
                    placeholder="Tu folio (ej. NX-8F2K)"
                    className="h-12 min-w-0 flex-1 border border-line bg-void px-4 font-mono text-sm text-bone outline-none transition placeholder:text-bone/25 focus:border-acid/60"
                  />
                  <ButtonLink href="/pedido/NX-0000" className="h-12 shrink-0" icon="arrowRight">
                    Consultar
                  </ButtonLink>
                </div>
                <p className="mt-2 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-bone/30">
                  Vista previa: el botón lleva a un folio de ejemplo.
                </p>
                <div className="mt-8 grid gap-3 sm:grid-cols-4">
                  {["Pedido", "Pago validado", "Activación", "Seguimiento"].map((step, index) => (
                    <div key={step} className="border border-line bg-void/40 p-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[0.55rem] text-acid">0{index + 1}</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-acid" />
                      </div>
                      <p className="mt-3 text-[0.72rem] font-semibold text-bone">{step}</p>
                      <p className="mt-1 text-[0.6rem] leading-relaxed text-bone/35">
                        {
                          [
                            "Recibes tu folio.",
                            "Una persona revisa el pago.",
                            "Te damos los pasos.",
                            "Te acompañamos por WhatsApp.",
                          ][index]
                        }
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="border-t border-line p-6 md:p-10 lg:border-l lg:border-t-0">
                <p className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-bone/35">
                  Qué puedes comprobar
                </p>
                <div className="mt-4 grid gap-3">
                  {PROOFS.map((proof) => (
                    <Link
                      key={proof.title}
                      href={proof.href}
                      className="group flex items-start gap-3 border border-line bg-void/40 p-4 transition hover:border-acid/50"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-line text-acid">
                        <Icon name={proof.icon} size={16} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-bone">{proof.title}</span>
                        <span className="mt-1 block text-[0.72rem] leading-relaxed text-bone/45">
                          {proof.text}
                        </span>
                      </span>
                      <span className="hidden shrink-0 items-center gap-1 self-center font-mono text-[0.55rem] uppercase tracking-[0.12em] text-acid sm:inline-flex">
                        {proof.cta}
                        <Icon name="arrowRight" size={12} />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-20">
          <OptionLabel number="02" title="Lo que sí / Lo que no" note="Contrato visual" />
          <div className="mt-6 border border-line bg-[#0A0810] p-6 md:p-10">
            <Badge tone="neon">Claro desde el principio</Badge>
            <h3 className="display mt-5 max-w-2xl text-4xl leading-[0.95] md:text-5xl">
              Lo que sí. <span className="text-bone/30">Lo que no.</span>
            </h3>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-bone/55">
              Sin letra pequeña: lo que ofrecemos y lo que no, antes de que pagues.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="border border-acid/30 bg-acid/[0.04] p-5">
                <div className="flex items-center gap-2 text-acid">
                  <Icon name="check" size={16} />
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em]">Lo que sí</p>
                </div>
                <ul className="mt-4 space-y-3">
                  {YES.map((item) => (
                    <li key={item} className="flex gap-2 text-sm leading-relaxed text-bone/70">
                      <Icon name="check" size={14} className="mt-0.5 shrink-0 text-acid" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border border-red-500/25 bg-red-500/[0.04] p-5">
                <div className="flex items-center gap-2 text-red-300">
                  <Icon name="close" size={16} />
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em]">Lo que no</p>
                </div>
                <ul className="mt-4 space-y-3">
                  {NO.map((item) => (
                    <li key={item} className="flex gap-2 text-sm leading-relaxed text-bone/55">
                      <Icon name="close" size={14} className="mt-0.5 shrink-0 text-red-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <ButtonLink href="/catalogo" variant="secondary" size="sm" icon="arrowRight">
                Ver condiciones de cada ficha
              </ButtonLink>
              <ButtonLink href="/faq" variant="ghost" size="sm" icon="arrowRight">
                Preguntas frecuentes
              </ButtonLink>
              <ButtonLink href="/terminos" variant="ghost" size="sm" icon="arrowRight">
                Términos
              </ButtonLink>
            </div>
          </div>
        </section>

        <section className="mt-20">
          <OptionLabel number="03" title="Ruta del pedido" note="Proceso con etapas reales" />
          <div className="mt-6 border border-line bg-[#0A0810] p-6 md:p-10">
            <Badge tone="electric">Ruta del pedido</Badge>
            <h3 className="display mt-5 text-4xl leading-[0.95] md:text-5xl">
              Así se mueve
              <br />
              <span className="text-electric">tu pedido.</span>
            </h3>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-bone/55">
              Cinco etapas, con lo que ves y lo que puedes verificar en cada una.
            </p>
            <ol className="mt-8 grid gap-3 lg:grid-cols-5">
              {ROUTE.map((step, index) => (
                <li key={step.title} className="border border-line bg-void/40 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[0.55rem] text-acid">0{index + 1}</span>
                    <Icon name={step.icon} size={16} className="text-bone/30" />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-bone">{step.title}</p>
                  <p className="mt-2 text-[0.7rem] leading-relaxed text-bone/45">{step.see}</p>
                  <p className="mt-3 border-t border-line pt-2 font-mono text-[0.52rem] uppercase leading-relaxed tracking-[0.1em] text-acid">
                    {step.check}
                  </p>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap gap-2">
              <ButtonLink href="/pedido/NX-0000" size="sm" icon="arrowRight">
                Consultar un folio
              </ButtonLink>
              <ButtonLink href="/faq" variant="secondary" size="sm" icon="arrowRight">
                Ver preguntas frecuentes
              </ButtonLink>
            </div>
          </div>
        </section>

        <section className="mt-20">
          <OptionLabel number="04" title="Sellos con evidencia" note="Prueba compacta" />
          <div className="mt-6 border border-line bg-[#0A0810] p-6 md:p-10">
            <Badge tone="acid">Sellos con evidencia</Badge>
            <h3 className="display mt-5 text-4xl leading-[0.95] md:text-5xl">
              Cuatro cosas
              <br />
              <span className="text-acid">que puedes comprobar.</span>
            </h3>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {SEALS.map((seal) => (
                <Link
                  key={seal.title}
                  href={seal.href}
                  className="group flex flex-col border border-line bg-void/40 p-5 transition hover:border-acid/50"
                >
                  <Icon name={seal.icon} size={22} className="text-acid" />
                  <p className="mt-4 text-sm font-semibold text-bone">{seal.title}</p>
                  <p className="mt-2 flex-1 text-[0.72rem] leading-relaxed text-bone/45">
                    {seal.text}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-acid">
                    {seal.cta}
                    <Icon name="arrowRight" size={12} />
                  </span>
                </Link>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-6">
              <span className="mr-2 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-bone/35">
                Compruébalo tú
              </span>
              <ButtonLink href="/pedido/NX-0000" size="sm" icon="arrowRight">
                Consultar folio
              </ButtonLink>
              <ButtonLink href="/faq" variant="secondary" size="sm" icon="arrowRight">
                Leer condiciones
              </ButtonLink>
              <ButtonLink href="/contacto" variant="ghost" size="sm" icon="headset">
                Hablar con el equipo
              </ButtonLink>
            </div>
          </div>
        </section>

        <footer className="mt-20 border-t border-line pt-6">
          <p className="text-[0.75rem] leading-relaxed text-bone/40">
            Vista previa interna. Los enlaces de folio usan un código de ejemplo; los enlaces a
            catálogo, FAQ, términos y contacto son reales.
          </p>
        </footer>
      </div>
    </main>
  );
}
