import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Instagram, Facebook, Linkedin } from "lucide-react";

function XLogoIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  );
}

function getIconForSocial(label: string) {
  const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    Instagram: Instagram,
    Facebook: Facebook,
    LinkedIn: Linkedin,
    Linkedin: Linkedin,
  };
  if (label === "X" || label === "Twitter") {
    return XLogoIcon;
  }
  return iconMap[label] || null;
}

export function Footer() {
  const year = new Date().getFullYear();
  const footer = siteConfig.footer;

  if (!footer) {
    return (
      <footer className="bg-black text-white border-t border-white/10 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-white/70">
          <p>© {year} {siteConfig.brand.name}. Todos los derechos reservados.</p>
        </div>
      </footer>
    );
  }

  const { about, columns, contact, social, map: mapConfig, legal, copyright } = footer;

  const copyrightText = copyright
    ? copyright.replace("{year}", String(year))
    : `© ${year} ${siteConfig.brand.name}. Todos los derechos reservados.`;

  const hasMap = mapConfig?.embedUrl && mapConfig.embedUrl.trim() !== "";

  return (
    <footer className="bg-black text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold tracking-wide mb-4">{about.title}</h3>
            <p className="text-sm text-white/70 leading-relaxed">{about.description}</p>
            {about.serviceArea && (
              <p className="text-xs text-white/50 mt-3">{about.serviceArea}</p>
            )}
          </div>

          <div className="md:col-span-6 grid grid-cols-3 gap-8">
            {columns.map((column) => (
              <div key={column.title}>
                <h4 className="text-sm font-semibold tracking-wide mb-4">{column.title}</h4>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm text-white/70 hover:text-white transition-colors focus:outline-none focus:underline"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-sm text-white/70 hover:text-white transition-colors focus:outline-none focus:underline"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="md:col-span-2">
            {contact && (
              <div className="mb-6">
                <h4 className="text-sm font-semibold tracking-wide mb-4">Contacto</h4>
                <ul className="space-y-3">
                  {contact.phone && (
                    <li>
                      <a
                        href={`tel:${contact.phone.replace(/\s/g, "")}`}
                        className="text-sm text-white/70 hover:text-white transition-colors focus:outline-none focus:underline"
                      >
                        {contact.phone}
                      </a>
                    </li>
                  )}
                  {contact.email && (
                    <li>
                      <a
                        href={`mailto:${contact.email}`}
                        className="text-sm text-white/70 hover:text-white transition-colors focus:outline-none focus:underline"
                      >
                        {contact.email}
                      </a>
                    </li>
                  )}
                  {contact.whatsappHref && (
                    <li>
                      <a
                        href={contact.whatsappHref}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-white/70 hover:text-white transition-colors focus:outline-none focus:underline"
                      >
                        WhatsApp
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            )}

            {social && social.length > 0 && (
              <div className="flex gap-4">
                {social.map((item) => {
                  const Icon = getIconForSocial(item.label);
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.label}
                      className="text-white/70 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white/50 rounded"
                    >
                      {Icon ? <Icon className="h-5 w-5" /> : <span className="text-sm">{item.label}</span>}
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {hasMap && (
          <div className="border-t border-white/10 py-10">
            <h3 className="text-sm font-semibold tracking-wide mb-4">{mapConfig.title}</h3>
            <iframe
              src={mapConfig.embedUrl}
              title={mapConfig.title}
              className="w-full h-48 md:h-40 rounded-xl border border-white/10"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {mapConfig.note && (
              <p className="text-xs text-white/50 mt-3">{mapConfig.note}</p>
            )}
            {mapConfig.openUrl && (
              <a
                href={mapConfig.openUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-white/70 hover:text-white transition-colors focus:outline-none focus:underline mt-2 inline-block"
              >
                Ver en Google Maps
              </a>
            )}
          </div>
        )}

        <div className="border-t border-white/10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/50">{copyrightText}</p>
          <nav aria-label="Legal">
            <ul className="flex items-center gap-4 text-sm">
              {legal.map((item, index) => (
                <li key={item.label} className="flex items-center">
                  {index > 0 && <span className="text-white/30 mx-2">·</span>}
                  <Link
                    href={item.href}
                    className="text-white/70 hover:text-white transition-colors focus:outline-none focus:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
