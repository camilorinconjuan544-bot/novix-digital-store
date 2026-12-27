import { clsx } from "clsx";
import { Icon, type IconName } from "@/components/ui/Icon";

const TRUST: { icon: IconName; title: string; text: string }[] = [
  { icon: "users", title: "Pago validado por una persona", text: "Revisamos el comprobante antes de activar." },
  { icon: "eye", title: "Tu pedido tiene folio", text: "Consultas el estado real cuando quieras." },
  { icon: "lock", title: "Nunca pedimos contraseñas", text: "La activación se hace contigo." },
  { icon: "whatsapp", title: "Soporte por WhatsApp", text: "Respondemos en horario hábil." },
];

export function TrustCintaNegra() {
  return (
    <section aria-label="Cómo funciona" className="border-b border-line bg-bone text-void">
      <div className="mx-auto grid max-w-[1280px] sm:grid-cols-2 lg:grid-cols-4">
        {TRUST.map((item, index) => (
          <div
            key={item.title}
            className={clsx(
              "group flex gap-3 px-5 py-5 transition-colors hover:bg-void/5 lg:px-6",
              index > 0 && "border-t border-void/10",
              index % 2 === 1 && "sm:border-l",
              index >= 2 && "sm:border-t",
              index > 0 && "lg:border-l lg:border-t-0",
            )}
          >
            <div className="flex shrink-0 flex-col items-center gap-2">
              <span className="font-mono text-[0.44rem] tracking-[0.16em] text-[#4c1d95]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="flex h-8 w-8 items-center justify-center border border-void/15 text-[#4c1d95] transition-transform duration-300 group-hover:-translate-y-0.5">
                <Icon name={item.icon} size={15} />
              </span>
            </div>
            <div>
              <p className="font-mono text-[0.5rem] uppercase leading-relaxed tracking-[0.1em] text-void">{item.title}</p>
              <p className="mt-1 text-[0.64rem] leading-relaxed text-void/55">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
