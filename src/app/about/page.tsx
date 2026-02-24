import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/ui/Container";

export function generateMetadata(): Metadata {
  return buildMetadata(siteConfig, {
    title: "Sobre Nosotros | B&L Hunter Douglas CDMX",
    description:
      "Conoce a B&L Interiores, especialistas en persianas Hunter Douglas en Ciudad de México. Asesoría, medición e instalación profesional.",
    canonicalUrl: "/about",
  });
}

export default function AboutPage() {
  const contact = siteConfig.contact;
  const address = typeof contact?.address === "string" 
    ? contact.address 
    : contact?.address 
      ? `${contact.address.street}, ${contact.address.neighborhood}, ${contact.address.postalCode}${contact.address.city ? `, ${contact.address.city}` : ""}`
      : "";

  const hours = contact?.openingHours?.join(" · ");

  return (
    <main className="min-h-screen bg-white">
      <section data-header-bg="black">
        <div className="bg-black pt-24 pb-16 lg:pt-28 lg:pb-20">
          <Container>
            <h1 className="text-4xl lg:text-5xl font-medium tracking-tight text-white">
              Sobre Nosotros
            </h1>
            <p className="mt-4 text-lg text-white/70 max-w-2xl">
              Transformamos espacios con soluciones de sombra de autor.
            </p>
          </Container>
        </div>
      </section>

      <section data-header-bg="white">
        <Container className="py-16 lg:py-20">
        <div className="max-w-5xl space-y-12">
          <section className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-medium tracking-tight">
              Nuestra historia
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              B&L Interiores CDMX es un negocio especializado en soluciones de 
              sombra premium. Nos dedicamos a transformar espacios residenciales y 
              corporativos con productos de la marca Hunter Douglas, ofreciendo 
              una experiencia de asesoría, selección e instalación que prioriza 
              el detalle, la precisión y el resultado estético.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              Nuestro enfoque es simple: escuchar atentamente las necesidades de 
              cada cliente, comprender las particularidades de su espacio y 
              recomendar la solución que mejor equilibre función, diseño y 
              presupuesto. No vendemos solo productos; acompañamos proyectos 
              desde la primera asesoría hasta la instalación final.
            </p>
          </section>

          <section className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-medium tracking-tight">
              Especialistas en Hunter Douglas
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Trabajamos exclusivamente con Hunter Douglas, marca líder mundial 
              en sistemas de persianas, cortinas y motorización. Esta relación 
              nos permite ofrecer acceso a las colecciones más completas del 
              mercado, con productos que destacan por su calidad de 
              materiales, innovación tecnológica y diseño atemporal.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              Desde persianas enrollables hasta sistemas Duette, Silhouette, 
              Soft Drapery y motorización PowerView, nuestra curaduría 
              incluye soluciones para cada tipo de espacio: dormitorios, 
              salas, comedores, oficinas, ventanales y terrazas.
            </p>
          </section>

          <section className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-medium tracking-tight">
              La experiencia B&L
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Lo que nos distingue es el acompañamiento. Entendemos que cada 
              proyecto de sombra es parte de una visión más amplia de 
              interiors. Por eso our service goes beyond selling products:
            </p>
            <ul className="mt-4 space-y-3 text-muted">
              <li className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-black/30 shrink-0" />
                <span>
                  <strong className="text-foreground font-medium">Asesoría personalizada:</strong>{" "}
                  Recomendamos productos basados en orientación, privacidad, 
                  control de luz y estilo.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-black/30 shrink-0" />
                <span>
                  <strong className="text-foreground font-medium">Medición precisa:</strong>{" "}
                  Cada proyecto es medido por nuestro equipo para un ajuste 
                  perfecto.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-black/30 shrink-0" />
                <span>
                  <strong className="text-foreground font-medium">Instalación impecable:</strong>{" "}
                  Colocación profesional, limpieza del espacio y revisión 
                  final con el cliente.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-black/30 shrink-0" />
                <span>
                  <strong className="text-foreground font-medium">Postventa dedicada:</strong>{" "}
                  Estamos disponibles para dudas, mantenimiento o garantías.
                </span>
              </li>
            </ul>
          </section>

          <div className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm text-center">
              <div className="text-3xl mb-3">✦</div>
              <h3 className="text-lg font-medium tracking-tight">Diseño curado</h3>
              <p className="mt-2 text-sm text-muted">
                Selección cuidadosa de productos que elevan la estética de cada espacio.
              </p>
            </div>
            <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm text-center">
              <div className="text-3xl mb-3">◎</div>
              <h3 className="text-lg font-medium tracking-tight">Precisión</h3>
              <p className="mt-2 text-sm text-muted">
                Medición y ajuste exacto para un resultado impecable.
              </p>
            </div>
            <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm text-center">
              <div className="text-3xl mb-3">⚡</div>
              <h3 className="text-lg font-medium tracking-tight">Instalación</h3>
              <p className="mt-2 text-sm text-muted">
                Ejecución profesional con limpieza y atención al detalle.
              </p>
            </div>
          </div>

          <section className="rounded-2xl border border-black/10 bg-neutral-50 p-6 sm:p-8">
            <h2 className="text-2xl font-medium tracking-tight text-center">
              Nuestro proceso
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-4">
              <div className="text-center">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/20 bg-white text-sm font-medium">
                  01
                </div>
                <p className="mt-3 text-sm font-medium">Asesoría</p>
                <p className="mt-1 text-xs text-muted">Escuchamos tu visión</p>
              </div>
              <div className="text-center">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/20 bg-white text-sm font-medium">
                  02
                </div>
                <p className="mt-3 text-sm font-medium">Selección</p>
                <p className="mt-1 text-xs text-muted">Curamos la mejor opción</p>
              </div>
              <div className="text-center">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/20 bg-white text-sm font-medium">
                  03
                </div>
                <p className="mt-3 text-sm font-medium">Medición</p>
                <p className="mt-1 text-xs text-muted">Tomamos medidas precisas</p>
              </div>
              <div className="text-center">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/20 bg-white text-sm font-medium">
                  04
                </div>
                <p className="mt-3 text-sm font-medium">Instalación</p>
                <p className="mt-1 text-xs text-muted">Ejecutamos con garantía</p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-medium tracking-tight">
              Visítanos
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Nuestro showroom está ubicado en la Ciudad de México. Agenda una 
              visita para ver muestras físicas de telas, sistemas y acabados. 
              Te recibirá nuestro equipo para una asesoría sin compromiso.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="text-sm">
                <p className="font-medium text-foreground">Dirección</p>
                <p className="mt-1 text-muted">{address}</p>
              </div>
              <div className="text-sm">
                <p className="font-medium text-foreground">Horario</p>
                <p className="mt-1 text-muted">{hours}</p>
              </div>
              <div className="text-sm">
                <p className="font-medium text-foreground">Teléfono</p>
                <p className="mt-1 text-muted">{contact?.phone}</p>
              </div>
              <div className="text-sm">
                <p className="font-medium text-foreground">Correo</p>
                <p className="mt-1 text-muted">{contact?.email}</p>
              </div>
            </div>
          </section>
        </div>
      </Container>
      </section>
    </main>
  );
}
