import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { formatMoney } from "@/lib/money";
import { listCustomers } from "@/lib/services/customers";

export const dynamic = "force-dynamic";

export default async function AdminCustomersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const customers = await listCustomers({ query: q });
  const totalSpent = customers.reduce((sum, customer) => sum + customer.totalSpent, 0);

  return (
    <div className="space-y-5">
      <div>
        <span className="eyebrow text-acid">Relación comercial</span>
        <h1 className="display mt-2 text-4xl text-bone">Clientes</h1>
        <p className="mt-1 text-sm text-bone/40">
          {customers.length} contactos · {formatMoney(totalSpent)} cobrados
        </p>
      </div>

      <form className="flex max-w-md items-center gap-2" action="/admin/clientes">
        <div className="relative flex-1">
          <Icon name="search" size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-bone/30" />
          <input
            name="q"
            defaultValue={q}
            placeholder="Nombre, correo o teléfono"
            className="chamfer-sm h-10 w-full border border-line bg-void pl-9 pr-3 text-sm outline-none focus:border-acid/60"
          />
        </div>
        <button className="chamfer-sm h-10 border border-line px-4 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-bone/60 transition hover:border-bone/40 hover:text-bone">
          Buscar
        </button>
      </form>

      <div className="overflow-x-auto border border-line bg-[#0A0810]">
        <table className="w-full min-w-[760px] text-left">
          <thead>
            <tr className="border-b border-line font-mono text-[0.52rem] uppercase tracking-[0.14em] text-bone/30">
              <th className="px-4 py-3">Cliente</th>
              <th className="px-4 py-3">Contacto</th>
              <th className="px-4 py-3">Pedidos</th>
              <th className="px-4 py-3">Cobrado</th>
              <th className="px-4 py-3">Último pedido</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {customers.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-sm text-bone/30">
                  Aún no hay clientes registrados por pedidos.
                </td>
              </tr>
            )}
            {customers.map((customer) => (
              <tr key={customer.key}>
                <td className="px-4 py-3 text-sm text-bone/85">{customer.name}</td>
                <td className="px-4 py-3">
                  <p className="text-[0.75rem] text-bone/60">{customer.email}</p>
                  <p className="font-mono text-[0.52rem] uppercase tracking-[0.08em] text-bone/25">
                    {customer.phone}
                  </p>
                </td>
                <td className="px-4 py-3 font-mono text-[0.7rem] text-bone/70">{customer.orders}</td>
                <td className="px-4 py-3 font-mono text-[0.7rem] text-acid">{formatMoney(customer.totalSpent)}</td>
                <td className="px-4 py-3 font-mono text-[0.55rem] text-bone/35">
                  {new Intl.DateTimeFormat("es-MX", { dateStyle: "short" }).format(customer.lastOrderAt)}
                </td>
                <td className="px-4 py-3 text-right">
                  <Link
                    href={`/admin/pedidos?q=${encodeURIComponent(customer.phone)}`}
                    className="inline-flex h-8 items-center gap-1.5 border border-line px-2.5 font-mono text-[0.52rem] uppercase tracking-[0.1em] text-bone/60 transition hover:border-acid/50 hover:text-acid"
                  >
                    Ver pedidos
                    <Icon name="arrowRight" size={12} />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="font-mono text-[0.55rem] leading-relaxed tracking-[0.04em] text-bone/25">
        Los clientes se agrupan por teléfono a partir de los pedidos. No se almacenan contraseñas ni
        datos de pago. Para ejercer derechos de privacidad, elimina o anonimiza el pedido
        correspondiente.
      </p>
    </div>
  );
}
