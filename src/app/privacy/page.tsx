import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/ui/Container";

export function generateMetadata(): Metadata {
  return buildMetadata(siteConfig, {
    title: "Aviso de Privacidad | B&L Hunter Douglas CDMX",
    description:
      "Aviso de privacidad de B&L Hunter Douglas CDMX. Conoce cómo protegemos tus datos personales en cumplimiento con la LFPDPPP.",
    canonicalUrl: "/privacy",
  });
}

export default function PrivacyPage() {
  const contact = siteConfig.contact;
  const address = typeof contact?.address === "string" 
    ? contact.address 
    : contact?.address 
      ? `${contact.address.street}, ${contact.address.neighborhood}, ${contact.address.postalCode}${contact.address.city ? `, ${contact.address.city}` : ""}`
      : "";

  return (
    <main className="min-h-screen bg-white">
      <section data-header-bg="black">
        <div className="bg-black pt-24 pb-16 lg:pt-28 lg:pb-20">
          <Container>
            <h1 className="text-4xl lg:text-5xl font-medium tracking-tight text-white">
              Aviso de Privacidad
            </h1>
            <p className="mt-4 text-lg text-white/70 max-w-2xl">
              Conoce cómo protegemos tus datos personales.
            </p>
          </Container>
        </div>
      </section>

      <section data-header-bg="white">
        <Container className="py-16 lg:py-20">
        <div className="max-w-5xl space-y-8">
          <section className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-medium tracking-tight">
              Responsable del tratamiento
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              B&L Interiores CDMX, en lo sucesivo «B&L», con domicilio en{" "}
              {address} y correo electrónico de contacto{" "}
              {contact?.email}, es el responsable del tratamiento y
              protección de sus datos personales conforme a la Ley Federal de
              Protección de Datos Personales en Posesión de Particulares
              (LFPDPPP) y demás normativa aplicable en México.
            </p>
          </section>

          <section className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-medium tracking-tight">
              Datos que recabamos
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              B&L recaba los datos personales necesarios para la prestación de
              sus servicios de asesoría, cotización, medición, instalación y
              seguimiento de proyectos de persianas y sistemas de sombra.
              Los datos que podemos solicitar incluyen:
            </p>
            <ul className="mt-4 space-y-2 text-muted">
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-black/30 shrink-0" />
                <span>Nombre completo</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-black/30 shrink-0" />
                <span>Correo electrónico</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-black/30 shrink-0" />
                <span>Teléfono fijo o móvil</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-black/30 shrink-0" />
                <span>Dirección del domicilio o proyecto</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-black/30 shrink-0" />
                <span>Información relevante sobre el proyecto (medidas, tipo de espacio, necesidades)</span>
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-medium tracking-tight">
              Finalidades del tratamiento
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Los datos personales que proporcione serán utilizados para las
              siguientes finalidades:
            </p>
            <ul className="mt-4 space-y-2 text-muted">
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-black/30 shrink-0" />
                <span>Contactarlo y darle seguimiento a sus solicitudes de asesoría o cotización</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-black/30 shrink-0" />
                <span>Realizar visitas de medición en su domicilio o espacio comercial</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-black/30 shrink-0" />
                <span>Elaborar y enviar cotizaciones personalizadas</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-black/30 shrink-0" />
                <span>Gestionar la venta, suministro e instalación de los productos seleccionados</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-black/30 shrink-0" />
                <span>Emitir facturas y comprobantes de pago cuando corresponda</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-black/30 shrink-0" />
                <span>Atención personalizada, postventa y garantía de los productos instalados</span>
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-medium tracking-tight">
              Transferencias de datos
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Sus datos personales podrán ser transferidos a terceros únicamente
              cuando sea necesario para el cumplimiento de los servicios
              contratados, tales como:
            </p>
            <ul className="mt-4 space-y-2 text-muted">
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-black/30 shrink-0" />
                <span>Proveedores de productos Hunter Douglas para la fabricación y envío de pedidos</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-black/30 shrink-0" />
                <span>Equipos de instalación independientes que realicen el servicio en su domicilio</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-black/30 shrink-0" />
                <span>Autoridades competentes cuando así lo requiera la legislación aplicable</span>
              </li>
            </ul>
            <p className="mt-4 text-muted leading-relaxed">
              En cualquier caso, B&L verificará que los terceros receptores
              mantengan las mismas medidas de seguridad y confidencialidad
              aplicables a los datos personales.
            </p>
          </section>

          <section className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-medium tracking-tight">
              Derechos ARCO y ejercicio de derechos
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Usted tiene derecho a acceder, rectificar, cancelar u oponerse
              (derechos ARCO) al tratamiento de sus datos personales, así como a
              revocar el consentimiento que en su caso nos haya otorgado.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              Para ejercer cualquiera de estos derechos, deberá presentar una
              solicitud en nuestro correo electrónico de contacto, incluyendo su
              nombre, domicilio, correo electrónico, teléfono, y una descripción
              clara de los datos respecto de los cuales busca ejercer el
              derecho correspondiente. Responderemos a su solicitud en un plazo
              máximo de 20 días hábiles.
            </p>
          </section>

          <section className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-medium tracking-tight">Cookies y analítica</h2>
            <p className="mt-4 text-muted leading-relaxed">
              Nuestro sitio web puede utilizar cookies y tecnologías similares
              para mejorar su experiencia de navegación, analizar el tráfico del
              sitio y comprender de dónde provienen nuestros visitantes. Las
              cookies no recopilan información que identifique personalmente a
              usted; los datos son anonimizados y se utilizan únicamente con
              fines estadísticos y de mejora del servicio.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              Puede configurar su navegador para rechazar todas las cookies o
              para indicar cuándo se está enviando una cookie. Sin embargo,
              algunas funcionalidades del sitio podrían no funcionar correctamente
              sin cookies.
            </p>
          </section>

          <section className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-medium tracking-tight">
              Medidas de seguridad
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              B&L ha implementado medidas de seguridad administrativas,
              técnicas y físicas razonables para proteger sus datos personales
              contra daño, pérdida, alteración, destrucción o el uso,
              acceso o tratamiento no autorizado. Estas medidas incluyen el
              almacenamiento de datos en servidores seguros, el uso de conexiones
              cifradas y el control de acceso restringido a personal
              autorizado.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              Ningún sistema de seguridad es impenetrable. B&L no puede
              garantizar la seguridad absoluta de la información, pero hacemos
              nuestro mejor esfuerzo por proteger sus datos conforme a los
              estándares de la industria.
            </p>
          </section>

          <section className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-medium tracking-tight">
              Cambios al aviso de privacidad
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              B&L se reserva el derecho de modificar, actualizar o complementar
              el presente aviso de privacidad en cualquier momento. Cualquier
              cambio será publicado en esta página con la fecha de última
              actualización correspondiente. Le recomendamos revisar
              periódicamente este aviso para estar informado sobre cómo
              protegemos sus datos.
            </p>
          </section>

          <div className="rounded-2xl border border-black/10 bg-neutral-50 p-6 sm:p-8">
            <h3 className="text-lg font-medium tracking-tight">Contacto</h3>
            <p className="mt-3 text-sm text-muted leading-relaxed">
              Para cualquier duda, solicitud o ejercicio de derechos respecto
              al tratamiento de sus datos personales, puede comunicarse con
              nosotros:
            </p>
            <div className="mt-4 space-y-2 text-sm text-muted">
              <p>
                <span className="font-medium text-foreground">Teléfono:</span>{" "}
                {contact?.phone}
              </p>
              <p>
                <span className="font-medium text-foreground">Correo:</span>{" "}
                {contact?.email}
              </p>
              <p>
                <span className="font-medium text-foreground">Dirección:</span>{" "}
                {address}
              </p>
            </div>
          </div>

          <p className="text-center text-sm text-muted">
            Última actualización: 18 de febrero de 2026
          </p>
        </div>
      </Container>
      </section>
    </main>
  );
}
