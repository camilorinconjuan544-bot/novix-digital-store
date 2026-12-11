import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout, LegalSection } from "@/components/legal/LegalLayout";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import { SITE_URL, STORE_NAME } from "@/lib/constants";

import { ogImage } from "@/lib/og-image";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description:
    "Condiciones de compra, activación, pagos, disponibilidad y uso de los servicios digitales de NØVIX.",
  alternates: { canonical: "/terminos" },
  openGraph: { title: "Términos y condiciones — NØVIX", url: `${SITE_URL}/terminos`, images: ogImage("Términos y condiciones", "LEGAL") },
};

const SECTIONS = [
  { id: "identidad", title: "Identidad del prestador" },
  { id: "objeto", title: "Objeto del sitio" },
  { id: "naturaleza", title: "Naturaleza del servicio" },
  { id: "compra", title: "Proceso de compra" },
  { id: "precios", title: "Precios y pagos" },
  { id: "activacion", title: "Activación y entrega" },
  { id: "cancelaciones", title: "Cancelaciones y reembolsos" },
  { id: "uso", title: "Uso aceptable" },
  { id: "marcas", title: "Marcas y propiedad intelectual" },
  { id: "responsabilidad", title: "Limitación de responsabilidad" },
  { id: "cambios", title: "Cambios a estos términos" },
  { id: "contacto", title: "Contacto" },
];

export default function TermsPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Términos y condiciones"
      updated="6 de diciembre de 2026"
      intro={`Estos términos regulan el uso de ${STORE_NAME} y la compra de servicios digitales a través de este sitio. Al generar un pedido aceptas estas condiciones.`}
      sections={SECTIONS}
    >
      <LegalSection id="identidad" title="Identidad del prestador">
        <p>
          {STORE_NAME} (en adelante, «NØVIX») opera este sitio web y ofrece servicios de
          entretenimiento y herramientas digitales en Colombia. Para cualquier asunto relacionado con
          estos términos puedes escribir a {CONTACT_EMAIL} o por WhatsApp al {WHATSAPP_DISPLAY}.
        </p>
        <p>
          Los datos fiscales y de domicilio del prestador se comparten en la confirmación del pedido o
          a solicitud del cliente para efectos de comprobantes.
        </p>
      </LegalSection>

      <LegalSection id="objeto" title="Objeto del sitio">
        <p>
          El sitio permite consultar un catálogo de servicios digitales, comparar modalidades y
          condiciones, armar un pedido y coordinar el pago con el equipo de NØVIX. La información
          publicada es descriptiva y no constituye una oferta vinculante hasta que el equipo confirma
          disponibilidad y precio.
        </p>
      </LegalSection>

      <LegalSection id="naturaleza" title="Naturaleza del servicio">
        <p>
          NØVIX es una tienda independiente. No es una filial, distribuidor oficial ni representante
          de las plataformas mencionadas en el catálogo, salvo que se indique expresamente lo
          contrario.
        </p>
        <p>
          Solo se comercializan suscripciones, licencias y servicios obtenidos de fuentes autorizadas
          y compatibles con las condiciones de cada proveedor. No se ofrecen accesos compartidos no
          autorizados ni se solicitan contraseñas de clientes.
        </p>
        <p>
          Cada plataforma mantiene sus propios términos, catálogo, calidad de transmisión y
          restricciones regionales. NØVIX no controla esos elementos.
        </p>
      </LegalSection>

      <LegalSection id="compra" title="Proceso de compra">
        <p>
          El cliente selecciona servicios, elige un método de pago y confirma el pedido. El sistema
          genera un folio único. En ese momento el pedido queda en estado «Pendiente» y no se ha
          realizado ningún cobro.
        </p>
        <p>
          El equipo revisa la disponibilidad y se comunica por WhatsApp para confirmar monto, datos de
          pago y tiempo estimado de activación. El pedido avanza a «Pago confirmado» únicamente cuando
          el equipo valida el pago.
        </p>
        <p>
          Puedes consultar el estado en la página de seguimiento usando tu folio. Los estados
          posibles son: Pendiente, Esperando pago, Pago confirmado, En procesamiento, Entregado y
          Cancelado.
        </p>
      </LegalSection>

      <LegalSection id="precios" title="Precios y pagos">
        <p>
          Los precios se muestran en pesos colombianos (COP). Cuando una ficha indica «REF.» el precio
          es de referencia y se confirma antes de pagar. El total definitivo es el que el equipo
          comunica al validar el pedido.
        </p>
        <p>
          Los métodos disponibles son transferencia Bancolombia, Nequi, Daviplata y coordinación directa por
          WhatsApp. El sitio no procesa cobros automáticos ni almacena datos de tarjetas.
        </p>
        <p>
          Los descuentos por combo se calculan sobre los precios publicados y se validan en el
          servidor al confirmar el pedido. No son acumulables entre sí.
        </p>
      </LegalSection>

      <LegalSection id="activacion" title="Activación y entrega">
        <p>
          La activación se realiza sobre la cuenta del cliente, en la modalidad descrita en cada
          ficha. El cliente es responsable de proporcionar los datos necesarios de su cuenta cuando el
          proveedor lo requiera, sin compartir contraseñas.
        </p>
        <p>
          Los tiempos de activación dependen del proveedor y se informan antes del pago. NØVIX no
          garantiza activaciones inmediatas.
        </p>
      </LegalSection>

      <LegalSection id="cancelaciones" title="Cancelaciones y reembolsos">
        <p>
          Puedes cancelar sin costo mientras el pedido no haya sido pagado. Si el servicio no está
          disponible después del pago, NØVIX lo informa y ofrece un servicio equivalente o la
          devolución del monto correspondiente por el mismo medio de pago.
        </p>
        <p>
          Una vez activado el servicio, la cancelación se sujeta a las políticas del proveedor. Los
          cargos por periodos ya disfrutados no son reembolsables.
        </p>
        <p>
          Para solicitar una cancelación escribe a {CONTACT_EMAIL} o por WhatsApp con tu folio.
        </p>
      </LegalSection>

      <LegalSection id="uso" title="Uso aceptable">
        <p>
          El cliente se compromete a usar los servicios de forma personal y lícita, a no revender
          accesos sin autorización y a no intentar vulnerar las medidas de seguridad de las
          plataformas. El incumplimiento puede provocar la cancelación del servicio sin reembolso.
        </p>
        <p>
          Queda prohibido usar el sitio para fraude, suplantación de identidad, automatización abusiva
          o cualquier actividad que afecte su disponibilidad.
        </p>
      </LegalSection>

      <LegalSection id="marcas" title="Marcas y propiedad intelectual">
        <p>
          Las marcas, logotipos y contenidos de las plataformas mencionadas pertenecen a sus
          titulares y se usan únicamente con fines descriptivos e informativos. La identidad visual de
          NØVIX, su logotipo, personaje y materiales gráficos son propiedad de NØVIX y no pueden
          reproducirse sin autorización.
        </p>
      </LegalSection>

      <LegalSection id="responsabilidad" title="Limitación de responsabilidad">
        <p>
          NØVIX responde por la correcta gestión del pedido y la activación del servicio contratado.
          No responde por fallas, cambios de catálogo, bloqueos o decisiones de las plataformas, ni
          por el uso que el cliente haga de su cuenta.
        </p>
        <p>
          El sitio se proporciona «tal cual». Se hacen esfuerzos razonables para mantener la
          información actualizada, pero pueden existir diferencias temporales entre el catálogo y la
          disponibilidad real; en esos casos prevalece la confirmación del equipo.
        </p>
      </LegalSection>

      <LegalSection id="cambios" title="Cambios a estos términos">
        <p>
          NØVIX puede actualizar estos términos para reflejar cambios operativos o legales. La versión
          vigente es la publicada en esta página, con su fecha de actualización. Los pedidos en curso
          se rigen por las condiciones aceptadas al momento de su confirmación.
        </p>
      </LegalSection>

      <LegalSection id="contacto" title="Contacto">
        <p>
          Dudas sobre estos términos: {CONTACT_EMAIL} · WhatsApp {WHATSAPP_DISPLAY}. También puedes
          usar la{" "}
          <Link href="/contacto" className="text-bone underline decoration-acid/40 underline-offset-4">
            página de contacto
          </Link>
          .
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
