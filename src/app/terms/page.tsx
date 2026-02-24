import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/ui/Container";

export function generateMetadata(): Metadata {
  return buildMetadata(siteConfig, {
    title: "Términos y Condiciones | B&L Hunter Douglas CDMX",
    description:
      "Términos y condiciones de los servicios de asesoría, medición, suministro e instalación de persianas Hunter Douglas en CDMX.",
    canonicalUrl: "/terms",
  });
}

export default function TermsPage() {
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
              Términos y Condiciones
            </h1>
            <p className="mt-4 text-lg text-white/70 max-w-2xl">
              Condiciones de servicio para asesoría, medición e instalación.
            </p>
          </Container>
        </div>
      </section>

      <section data-header-bg="white">
        <Container className="py-16 lg:py-20">
        <div className="max-w-5xl space-y-8">
          <section className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-medium tracking-tight">
              Alcance del servicio
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              B&L Interiores CDMX ofrece servicios de asesoría personalizada,
              curaduría de diseño, medición profesional, suministro e instalación
              de persianas y sistemas de sombra de la marca Hunter Douglas. 
              Nuestros servicios están orientados a proyectos residenciales y 
              corporativos en la Ciudad de México y zona metropolitana.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              Cada proyecto es único. Las recomendaciones y soluciones que 
              proporcionamos se basan en las características específicas de 
              cada espacio, las necesidades del cliente y el presupuesto 
              acordado.
            </p>
          </section>

          <section className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-medium tracking-tight">
              Cotizaciones y vigencia
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Toda cotización generada por B&L tiene una vigencia de 30 días 
              naturales a partir de su fecha de emisión, salvo que se indique 
              lo contrario. Los precios cotizados incluyen el producto, la 
              medición y la instalación, salvo que se especifique lo contrario.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              Una vez aprobada la cotización y realizado el pago correspondiente,
              el precio remainecerá fijo. Cualquier modificación al proyecto 
              original (cambio de producto, medidas etc.) podrá 
              adicionales, requerir una nueva cotización o ajuste.
            </p>
          </section>

          <section className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-medium tracking-tight">
              Anticipos y pagos
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Para iniciar la fabricación de los productos, se requerirá un 
              anticipo del 50% del valor total del proyecto. El 50% restante 
              deberá liquidarse antes de la instalación o al momento de 
              concluir el servicio, según se indique en la cotización.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              Los métodos de pago disponibles incluyen transferencia bancaria 
              y pago con tarjeta en nuestras instalaciones. No se procesan 
              devoluciones de anticipos una vez iniciado el proceso de 
              fabricación.
            </p>
          </section>

          <section className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-medium tracking-tight">
              Tiempos de entrega
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Los tiempos de entrega varían según la colección seleccionada, 
              el nivel de personalización y la disponibilidad del fabricante. 
              En condiciones normales, el tiempo de fabricación oscila entre 
              2 y 4 semanas; productos con motorización o medidas especiales 
              puedenextenderse a 5 o 6 semanas.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              Una vez listos los productos, coordinaremos la fecha de 
              instalación según la disponibilidad del cliente. Los tiempos 
              estimados son orientativos; B&L no se hace responsable por 
              retrasos derivados de circunstancias ajenas a nuestro control, 
              incluyendo pero no limitado a: retrasos del fabricante, condiciones 
              climáticas o problemas logísticos.
            </p>
          </section>

          <section className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-medium tracking-tight">
              Cancelaciones y cambios
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              El cliente podrá cancelar un pedido antes de que inicie la 
              fabricación, perdiendo únicamente el anticipo como penalización.
              Una vez iniciado el proceso de fabricación, no se aceptan 
              cancelaciones.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              Los cambios en especificaciones (medidas, color, modelo) serán 
              evaluados caso por caso y podrán generar costos adicionales o 
              ajustes en los tiempos de entrega.
            </p>
          </section>

          <section className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-medium tracking-tight">Garantías</h2>
            <p className="mt-4 text-muted leading-relaxed">
              Los productos Hunter Douglas cuentan con garantía de fabricante,
              cuyos términos varían según la línea de producto. B&L ofrece 
              garantía de instalación por un período de 12 meses a partir de 
              la fecha de colocación, cubriendo defectos de instalación 
              directamente relacionados con nuestra mano de obra.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              La garantía de instalación no cubre: daños por uso indebido, 
              modificaciones realizadas por terceros, desgaste natural por 
              uso, ni problemas derivados de condiciones estructurales del 
              inmueble. Para hacer efectiva cualquier garantía, el cliente 
              deberá presentar su comprobante de compra.
            </p>
          </section>

          <section className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-medium tracking-tight">
              Limitación de responsabilidad
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              La responsabilidad de B&L se limita al valor del servicio 
              contratado. No seremos responsables por daños indirectos, 
              consecuenciales, lucro cesante o cualquier otra pérdida 
              derivada de defectos en los productos o la instalación, 
              más allá de lo expresamente cubierto por las garantías 
              establecidas.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              El cliente es responsable de informar sobre condiciones 
              especiales del inmueble (paredes huecas, problemas de 
              humedad, instalaciones eléctricas defectuosas, etc.) que 
              puedan afectar la instalación. B&L no se hace responsable 
              por daños derivados de condiciones no comunicadas.
            </p>
          </section>

          <section className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-medium tracking-tight">
              Propiedad intelectual
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              El contenido de este sitio web, incluyendo fotografías, 
              descripciones, diseños, logotipos y materiales gráficos, son 
              propiedad de B&L Interiores CDMX o de sus proveedores y están 
              protegidos por las leyes de propiedad intelectual vigentes en 
              México.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              Queda prohibida la reproducción, distribución, modificación o 
              uso comercial de cualquier contenido sin autorización previa 
              y por escrito de B&L.
            </p>
          </section>

          <section className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-medium tracking-tight">Jurisdicción</h2>
            <p className="mt-4 text-muted leading-relaxed">
              Los presentes términos y condiciones se regirán e interpretarán 
              conforme a las leyes de los Estados Unidos Mexicanos, 
              específicamente las del Distrito Federal (ahora Ciudad de 
              México). Cualquier controversia derivada de la relación 
              comercial será sometida a la jurisdicción exclusiva de los 
              tribunales competentes de la Ciudad de México, renunciando 
              el cliente a cualquier otro fuero que pudiera corresponderle.
            </p>
          </section>

          <div className="rounded-2xl border border-black/10 bg-neutral-50 p-6 sm:p-8">
            <h3 className="text-lg font-medium tracking-tight">Contacto</h3>
            <p className="mt-3 text-sm text-muted leading-relaxed">
              Para aclaraciones sobre estos términos, puede comunicarse con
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
