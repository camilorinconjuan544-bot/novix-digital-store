import { Icon, type IconName } from "@/components/ui/Icon";

const ITEMS: { icon: IconName; title: string; text: string }[] = [
  { icon: "users", title: "Pago validado por una persona", text: "Revisamos el comprobante antes de activar." },
  { icon: "eye", title: "Tu pedido tiene folio", text: "Consultas el estado real cuando quieras." },
  { icon: "lock", title: "Nunca pedimos contraseñas", text: "La activación se hace contigo." },
  { icon: "whatsapp", title: "Soporte por WhatsApp", text: "Respondemos en horario hábil." },
];

export function TrustStrip() {
  return (
    <section className="border-y border-[#D9D0C1]">
      <div className="mx-auto grid max-w-[1200px] gap-6 px-5 py-6 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map((item) => (
          <div key={item.title} className="flex gap-3">
            <Icon name={item.icon} size={17} className="mt-0.5 shrink-0 text-[#1D3FE8]" />
            <div>
              <p className="text-[0.8rem] font-semibold text-[#171412]">{item.title}</p>
              <p className="mt-0.5 text-[0.72rem] leading-relaxed text-[#6F675C]">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
