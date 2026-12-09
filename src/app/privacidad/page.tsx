import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout, LegalSection } from "@/components/legal/LegalLayout";
import { CONTACT_EMAIL } from "@/lib/whatsapp";
import { SITE_URL, STORE_NAME } from "@/lib/constants";

import { ogImage } from "@/lib/og-image";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Qué datos recopila NØVIX, para qué los usa, cuánto tiempo los conserva y cómo ejercer tus derechos.",
  alternates: { canonical: "/privacidad" },
  openGraph: { title: "Política de privacidad — NØVIX", url: `${SITE_URL}/privacidad`, images: ogImage("Política de privacidad", "LEGAL") },
};

const SECTIONS = [
  { id: "responsable", title: "Responsable de los datos" },
  { id: "datos", title: "Datos que recopilamos" },
  { id: "finalidades", title: "Para qué los usamos" },
  { id: "base", title: "Base legal" },
  { id: "conservacion", title: "Conservación" },
  { id: "comparticion", title: "Con quién los compartimos" },
  { id: "seguridad", title: "Seguridad" },
  { id: "cookies", title: "Cookies y almacenamiento local" },
  { id: "derechos", title: "Tus derechos" },
  { id: "menores", title: "Menores de edad" },
  { id: "cambios", title: "Cambios a esta política" },
];

export default function PrivacyPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Política de privacidad"
      updated="6 de diciembre de 2026"
      intro={`Esta política explica qué datos personales recopila ${STORE_NAME}, cómo los usa y cómo puedes controlarlos. Aplica al sitio web y a la atención por WhatsApp.`}
      sections={SECTIONS}
    >
      <LegalSection id="responsable" title="Responsable de los datos">
        <p>
          {STORE_NAME} («NØVIX») es responsable del tratamiento de los datos personales que recopila a
          través de este sitio. Contacto para temas de privacidad: {CONTACT_EMAIL}.
        </p>
      </LegalSection>

      <LegalSection id="datos" title="Datos que recopilamos">
        <p>
          <strong className="text-bone/75">Datos que proporcionas al comprar:</strong> nombre, correo
          electrónico, número de WhatsApp y notas opcionales del pedido.
        </p>
        <p>
          <strong className="text-bone/75">Datos del pedido:</strong> servicios seleccionados, montos,
          método de pago elegido, folio y estado. No almacenamos números de tarjeta, códigos de
          verificación ni contraseñas de plataformas.
        </p>
        <p>
          <strong className="text-bone/75">Datos de uso:</strong> eventos técnicos agregados (vistas de
          página, vistas de producto, agregados al carrito, clics a WhatsApp) con la ruta y un
          identificador de producto. No usamos estos eventos para identificar personas.
        </p>
        <p>
          <strong className="text-bone/75">Datos de administración:</strong> correo, nombre, rol,
          último acceso y registros de auditoría de las acciones realizadas en el panel.
        </p>
      </LegalSection>

      <LegalSection id="finalidades" title="Para qué los usamos">
        <p>
          Para procesar y dar seguimiento a tu pedido, confirmar disponibilidad y coordinar el pago;
          para responder consultas y brindar soporte; para cumplir obligaciones legales y fiscales; y
          para mejorar el catálogo y la experiencia del sitio mediante métricas agregadas.
        </p>
        <p>
          No usamos tus datos para enviar publicidad de terceros ni para perfilarte con fines
          comerciales ajenos a NØVIX.
        </p>
      </LegalSection>

      <LegalSection id="base" title="Base legal">
        <p>
          Tratamos los datos necesarios para ejecutar el pedido que solicitas y para cumplir
          obligaciones legales. Las métricas de uso se basan en nuestro interés legítimo en mejorar el
          servicio y no permiten identificar personas. Cuando se requiera consentimiento adicional, lo
          solicitaremos de forma expresa.
        </p>
      </LegalSection>

      <LegalSection id="conservacion" title="Conservación">
        <p>
          Conservamos los datos del pedido mientras exista una relación comercial y durante el plazo
          necesario para atender aclaraciones o cumplir obligaciones legales. Los eventos de uso se
          conservan de forma agregada y se eliminan o anonimizan cuando dejan de ser útiles.
        </p>
      </LegalSection>

      <LegalSection id="comparticion" title="Con quién los compartimos">
        <p>
          Solo con proveedores necesarios para operar el sitio: hospedaje e infraestructura, base de
          datos y, cuando aplique, el proveedor de pagos autorizado. Estos proveedores tratan la
          información por cuenta de NØVIX y conforme a sus propias obligaciones.
        </p>
        <p>
          No vendemos ni rentamos datos personales. Podemos entregar información si una autoridad
          competente lo requiere conforme a la ley.
        </p>
      </LegalSection>

      <LegalSection id="seguridad" title="Seguridad">
        <p>
          Aplicamos medidas técnicas y organizativas razonables: contraseñas administrativas
          almacenadas con hash, sesiones firmadas en cookies httpOnly, validación de datos en el
          servidor, límites de intentos en formularios y accesos, registro de auditoría de acciones
          administrativas y separación entre el sitio público y el panel.
        </p>
        <p>
          Ningún sistema es infalible. Si detectamos un incidente que afecte tus datos, lo
          comunicaremos a las personas afectadas y a la autoridad cuando corresponda.
        </p>
      </LegalSection>

      <LegalSection id="cookies" title="Cookies y almacenamiento local">
        <p>
          Usamos una cookie de sesión estrictamente necesaria para el panel administrativo, con
          atributos httpOnly, sameSite y expiración. El carrito se guarda en el almacenamiento local
          de tu navegador y no se comparte con terceros.
        </p>
        <p>
          No utilizamos cookies publicitarias ni rastreadores de terceros. Puedes borrar el
          almacenamiento local desde tu navegador en cualquier momento; esto vaciará tu carrito.
        </p>
      </LegalSection>

      <LegalSection id="derechos" title="Tus derechos">
        <p>
          Puedes solicitar acceso a tus datos, su corrección, eliminación u oposición a determinados
          tratamientos escribiendo a {CONTACT_EMAIL} o por WhatsApp con el folio de tu pedido.
          Responderemos en un plazo razonable y te indicaremos los pasos necesarios para verificar tu
          identidad.
        </p>
        <p>
          También puedes solicitar la portabilidad de los datos de tus pedidos en un formato legible.
        </p>
      </LegalSection>

      <LegalSection id="menores" title="Menores de edad">
        <p>
          El sitio está dirigido a personas mayores de edad con capacidad para contratar. Si detectamos
          datos de menores sin autorización de su tutor, procederemos a eliminarlos.
        </p>
      </LegalSection>

      <LegalSection id="cambios" title="Cambios a esta política">
        <p>
          Podemos actualizar esta política para reflejar cambios en nuestras prácticas o en la
          normativa. Publicaremos la versión vigente en esta página con su fecha de actualización. Si
          el cambio es sustancial, lo destacaremos en el sitio.
        </p>
        <p>
          Consulta también nuestros{" "}
          <Link href="/terminos" className="text-bone underline decoration-acid/40 underline-offset-4">
            términos y condiciones
          </Link>
          .
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
