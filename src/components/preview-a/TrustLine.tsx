import { Icon, type IconName } from "@/components/ui/Icon";

const ITEMS: { icon: IconName; label: string }[] = [
  { icon: "users", label: "Pago validado por una persona" },
  { icon: "eye", label: "Consulta tu pedido con tu folio" },
  { icon: "lock", label: "Nunca pedimos contraseñas" },
  { icon: "whatsapp", label: "Soporte por WhatsApp" },
];

export function TrustLine() {
  return (
    <div className="border-y border-[#26262C] bg-[#0C0C0F]">
      <div className="mx-auto grid max-w-6xl gap-3 px-5 py-4 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map((item) => (
          <div key={item.label} className="flex items-center gap-2 text-[0.78rem] text-[#9B97A3]">
            <Icon name={item.icon} size={15} className="text-[#B7FF00]" />
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
}
