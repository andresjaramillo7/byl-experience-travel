import type { SiteConfig } from "@/types";
import { getBaseUrl } from "@/lib/base-url";

export const siteConfig: SiteConfig = {
  brand: {
    name: "B&L Hunter Douglas CDMX",
  },
  baseUrl: getBaseUrl(),
  seo: {
    title: "Persianas Hunter Douglas en CDMX | B&L Distribuidor Autorizado",
    description: "Distribuidor autorizado Hunter Douglas en Ciudad de México. Persianas sheer, enrollables, Duette y motorización para espacios residenciales y corporativos.",
    openGraphImage: "/og.webp",
    locale: "es_MX",
    keywords: ["Hunter Douglas CDMX", "persianas Ciudad de México", "persianas premium", "cortinas motorizadas", "Duette", "persianas enrollables"],
    geo: {
      country: "México",
      region: "Ciudad de México",
    },
    priceRange: "$$$",
  },
  hero: {
    title: "Donde la luz define el espacio.\nDiseño que trasciende.",
    subtitle: "Transforma tus espacios con soluciones de sombra de autor. Distribuidor oficial Hunter Douglas con showroom físico en Ciudad de México.",
    primaryCta: "Solicitar asesoría",
    secondaryCta: "Visitar Showroom",
  },
  authority: {
  title: "Distribuidor Autorizado Hunter Douglas® en Ciudad de México",
  pillars: [
    {
      title: "Excelencia",
      description:
        "Autenticidad y calidad en cada pieza, acompañadas por asesoría experta y ejecución profesional.",
    },
    {
      title: "Diseño",
      description:
        "Curaduría a la medida para lograr un resultado armónico, elegante y funcional en tus espacios.",
    },
    {
      title: "Tecnología",
      description:
        "Automatización y control inteligente para elevar el confort, con una experiencia simple y segura.",
    },
  ],
},
  products: {
    title: "Colección Hunter Douglas® en Ciudad de México",
    description: "Soluciones premium de sombra y privacidad que transforman hogares y oficinas en CDMX con elegancia y control de luz.",
    products: [
      {
        title: "Duette",
        description: "Aislante térmico y acústico con diseño tipo panal.",
        image: "/duette-1600.webp",
        mark: "r",
        layout: "hero",
      },
      {
        title: "Soft Drapery",
        description: "Caída elegante y textura suave, hecha a medida.",
        image: "/softdrappery-1600.webp",
        mark: undefined,
        layout: "standard",
      },
      {
        title: "Roller",
        description: "Líneas limpias y control de luz versátil.",
        image: "/roller-1600.webp",
        mark: undefined,
        variants: [
          { id: "enrollable", name: "Enrollable", description: "Líneas limpias y control de luz versátil." },
        ],
        layout: "standard",
      },
      {
        title: "PowerView",
        description: "Motorización inteligente con escenas y horarios.",
        image: "/powerview-1600.webp",
        mark: "r",
        layout: "wide",
      },
      {
        title: "Toldos",
        description: "Sombra exterior premium para terrazas y fachadas.",
        image: "/toldos-1600.webp",
        mark: undefined,
        variants: [
          { id: "outdoors", name: "Outdoors", description: "Protección y diseño para exterior." },
          { id: "green", name: "Green", description: "Sombra funcional con enfoque verde." },
        ],
        layout: "wide",
      },
      {
        title: "Twinline",
        description: "Privacidad y luz en un solo sistema.",
        image: "/twinline-1600.webp",
        mark: "tm",
        layout: "standard",
      },
      {
        title: "Silhouette",
        description: "Luz suave sin perder la vista al exterior.",
        image: "/silhouette-1600.webp",
        mark: "r",
        layout: "tall",
      },
      {
        title: "Nantucket",
        description: "Estilo clásico tipo shutter, resistente y atemporal.",
        image: "/nantucket-1600.webp",
        mark: "tm",
        layout: "standard",
      },
      {
        title: "Luminette",
        description: "Ideal para ventanales: luz difusa y elegancia.",
        image: "/luminette-1600.webp",
        mark: "r",
        layout: "standard",
      },
      {
        title: "Pirouette",
        description: "Control sofisticado de luz con volumen suave.",
        image: "/pirouette-1600.webp",
        mark: "r",
        layout: "standard",
      },
    ],
    showcase: {
      autoRotate: true,
      intervalMs: 5000,
      pauseOnHover: true,
    },
  },
  process: {
    title: "Acompañamiento Privado en Ciudad de México",
    description:
      "De la asesoría inicial a una instalación impeccable, con atención al detalle en cada etapa.",
    steps: [
      {
        title: "Asesoría Personalizada",
        description:
          "Escuchamos tu estilo, necesidades y prioridades para definir la mejor solución.",
      },
      {
        title: "Curaduría de Diseño",
        description:
          "Seleccionamos sistemas de sombra, textiles y acabados que elevan tu espacio.",
      },
      {
        title: "Proyecto a la Medida",
        description:
          "Medición, especificación y ajuste preciso para un resultado perfecto.",
      },
      {
        title: "Instalación Impecable",
        description:
          "Equipo especializado para una ejecución limpia, puntual y con garantía.",
      },
    ],
  },
  showroom: {
    title: "Showroom privado Hunter Douglas en CDMX",
    description:
      "Agenda una visita y descubre una selección curada de tejidos, texturas y automatización. Asesoría especializada para soluciones a medida en residencias y espacios corporativos.",
    ctaLabel: "Agendar asesoría",
    ctaHref: "#lead-form",
    ctaMapsLabel: "Ver ubicación en Google Maps",
    ctaMapsHref: "https://www.google.com/maps/place/B%26L+Interiores+CDMX/@19.3419029,-99.2563412,17z/data=!3m1!4b1!4m6!3m5!1s0x85d20149493cf9a1:0x267e13da533ece69!8m2!3d19.3419029!4d-99.2537663!16s%2Fg%2F11v0mvfdvx?entry=ttu&g_ep=EgoyMDI2MDIxNi4wIKXMDSoASAFQAw%3D%3D",
  },
  faq: {
    title: "Lo que debes saber",
    eyebrow: "Preguntas frecuentes",
    description:
      "Respondemos tus dudas sobre persianas Hunter Douglas en Ciudad de México. Nuestra asesoría es personalizada y sin compromiso.",
    cta: {
      label: "Agenda una asesoría por WhatsApp",
      href: "https://wa.me/525541448911",
      secondaryLabel: "o déjanos tus datos",
      secondaryHref: "#lead-form",
    },
    faqs: [
      {
        question: "¿Son distribuidores autorizados Hunter Douglas en CDMX?",
        answer:
          "Sí, somos distribuidores autorizados Hunter Douglas en Ciudad de México. Esto significa que todos nuestros productos son originales, con acceso directo a las colecciones completas del fabricante y a los procesos oficiales de garantía. Te orientamos para elegir la solución ideal según tu espacio, estilo y presupuesto.",
      },
      {
        question: "¿Ofrecen asesoría y medición a domicilio?",
        answer:
          "Sí, realizamos visitas de asesoría en tu domicilio o espacio comercial. Llevamos muestras físicas de telas y sistemas para que puedas ver y tocar los materiales. Tomamos medidas precisas, evaluamos la luz natural y privacidad de cada ventana y te recomendamos la mejor opción con una cotización detallada.",
      },
      {
        question: "¿Cuáles son los tiempos de entrega e instalación?",
        answer:
          "Los tiempos dependen de la colección y personalización. En promedio, la fabricación toma entre 2 y 4 semanas; productos con motorización o medidas especiales pueden extenderse a 5 o 6 semanas. Una vez listo, coordinamos la instalación en un día según tu disponibilidad. Siempre confirmamos fechas tras aprobar las especificaciones.",
      },
      {
        question: "¿Qué es la motorización PowerView y la recomiendan?",
        answer:
          "PowerView es el sistema de motorización inteligente de Hunter Douglas. Permite controlar persianas desde un control remoto, app móvil o integrarse con sistemas de domótica (Apple HomeKit, Google Home, Amazon Alexa). Es ideal para ventanales grandes, dobles alturas o proyectos premium donde el confort y la automatización son prioritarios. Te asesoramos sobre si se adapta a tu proyecto.",
      },
      {
        question: "¿Qué recomiendan para residencias vs. espacios corporativos?",
        answer:
          "Para residencias priorizamos el confort, la privacidad y el control de luz natural, especialmente en dormitorios y salas. Para corporativos enfocamos en control de brillo en pantallas, uniformidad visual, durabilidad y facilidad de mantenimiento. En ambos casos curamos una selección a medida que eleven el diseño del espacio.",
      },
      {
        question: "¿Cómo se limpian y mantienen las persianas Hunter Douglas?",
        answer:
          "El mantenimiento depende del material. Las persianas enrollables y Duette generalmente requieren un paño seco o aspiradora de baja potencia. Evita productos agresivos. Algunos tejidos permiten limpieza profesional. Te damos instrucciones específicas al entregar tu pedido para que preserves la apariencia y funcionamiento por años.",
      },
      {
        question: "¿En qué zonas de CDMX ofrecen servicio con instalación?",
        answer:
          "Damos servicio en toda la Ciudad de México y zona metropolitana. Cobertura incluye las alcaldías principales y municipios cercanos. Si tu dirección está fuera del área principal, contáctanos para confirmar viabilidad y acordar logistics. Agenda tu asesoría sin compromiso.",
      },
    ],
  },
  sections: [
    { id: "hero", type: "hero", label: "Inicio", headerBg: "hero" },
    { id: "autoridad", type: "authority", label: "Nosotros", headerBg: "black" },
    { id: "productos", type: "products", label: "Productos", headerBg: "white" },
    { id: "proceso", type: "process", label: "Proceso", headerBg: "black" },
    { id: "showroom", type: "showroom", label: "Showroom", headerBg: "white" },
    { id: "faq", type: "faq", label: "Preguntas", headerBg: "black" },
    { id: "lead-form", type: "lead-form", label: "Contacto", headerBg: "white", props: { title: "Solicita una Asesoría Personalizada" } },
  ],
  images: {
    heroAlt: "Imagen de producto",
    showroomAlt: "Showroom",
  },
  about: {
    title: "Sobre Nosotros",
    content: [
      "Es tu distribuidor autorizado de persianas y cortinas premium. Nos especializamos en proporcionar soluciones de sombras de primera calidad para espacios residenciales y corporativos.",
      "Con años de experiencia en el mercado, entendemos las necesidades únicas de nuestros clientes y ofrecemos asesoría personalizada para cada proyecto. Nuestra misión es transformar tus espacios con productos que combinan funcionalidad, diseño y calidad premium.",
    ],
    contactTitle: "Contáctanos",
  },
  form: {
    fields: {
      name: true,
      email: true,
      phone: true,
      message: true,
    },
    labels: {
      name: "Nombre",
      email: "Correo electrónico",
      phone: "Teléfono",
      message: "Mensaje",
      submit: "Enviar",
    },
    messages: {
      success: "Gracias. Nos pondremos en contacto contigo pronto.",
      error: "Algo salió mal. Por favor, intenta de nuevo.",
      loading: "Enviando…",
    },
  },
  storage: {
    type: "google-sheets",
  },
  legal: {
    companyName: "B&L Hunter Douglas CDMX",
    contactEmail: "contacto@bylhunterdouglas.com",
    contactPhone: "+52 55 1849 5036",
    address: "Ciudad de México, México",
  },
  contact: {
    phone: "55 4144 8911",
    email: "contacto@bylhunterdouglas.com",
    address:
      "Calz. de las Águilas 2006 (Plaza Axomiatla), Lomas de Axomiatla, Álvaro Obregón, 01820, CDMX.",
    openingHours: [
      "Lun–Vie · 10:00–18:00",
      "Sáb · 10:00–14:00",
      "Dom · Cerrado",
      "Visitas con cita · Atención personalizada",
    ],
    website: "bylpersianas.com.mx",
    geo: {
      lat: 19.4326,
      lng: -99.1332,
    },
  },
  navigation: {
    labels: {
      hero: "Inicio",
      productos: "Productos",
      proceso: "Asesorias",
      autoridad: "Nosotros",
      showroom: "Showroom",
      faq: "Preguntas",
      "lead-form": "Contacto",
      about: "Nosotros",
    },
    whatsappLabel: "WhatsApp",
    legal: {
      privacy: "Aviso de Privacidad",
      terms: "Términos y Condiciones",
    },
  },
  footer: {
    about: {
      title: "B&L Hunter Douglas CDMX",
      description:
        "Distribuidor autorizado Hunter Douglas en Ciudad de México. Persianas, cortinas y toldos premium con asesoría, instalación y motorización para residencias y corporativos.",
      serviceArea: "Atendemos CDMX y zona metropolitana.",
    },
    columns: [
      {
        title: "Productos",
        links: [
          { label: "Persianas", href: "/#productos" },
          { label: "Cortinas", href: "/#productos" },
          { label: "Toldos", href: "/#productos" },
          { label: "Motorización", href: "/#productos" },
        ],
      },
      {
        title: "Servicios",
        links: [
          { label: "Cotizar", href: "/#lead-form" },
          { label: "Instalación", href: "/#lead-form" },
          { label: "Mantenimiento", href: "/#lead-form" },
          { label: "Asesoría", href: "/#lead-form" },
        ],
      },
      {
        title: "Atención",
        links: [
          { label: "Garantía", href: "/#faq" },
          { label: "Preguntas frecuentes", href: "/#faq" },
          { label: "Postventa", href: "/#lead-form" },
          { label: "WhatsApp", href: "https://wa.me/525541448911", external: true },
        ],
      },
    ],
    contact: {
      phone: "55 4144 8911",
      email: "contacto@bylhunterdouglas.com",
      whatsappHref: "https://wa.me/525541448911",
      addressLines: ["Ciudad de México", "México"],
    },
    social: [
      { label: "Instagram", href: "https://www.instagram.com/bylinteriores" },
      { label: "Facebook", href: "https://www.facebook.com/ByLPersianas/" },
      { label: "LinkedIn", href: "https://www.linkedin.com/showcase/bylinteriores" },
      { label: "X", href: "https://x.com/bylinteriores" },
    ],
    map: {
      title: "Ubicación",
      embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3764.6289032369345!2d-99.2537663!3d19.341902900000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d20149493cf9a1%3A0x267e13da533ece69!2sB%26L%20Interiores%20CDMX!5e0!3m2!1ses-419!2smx!4v1771452357230!5m2!1ses-419!2smx",
      openUrl: "https://www.google.com/maps/place/B%26L+Interiores+CDMX/@19.3419029,-99.2537663,17z/data=!3m1!4b1!4m6!3m5!1s0x85d20149493cf9a1:0x267e13da533ece69!8m2!3d19.3419029!4d-99.2537663!16s%2Fg%2F11v0mvfdvx?entry=ttu&g_ep=EgoyMDI2MDIxNi4wIKXMDSoASAFQAw%3D%3D",
      note: "Agenda una visita para ver muestras.",
    },
    legal: [
      { label: "Términos y Condiciones", href: "/terms" },
      { label: "Política de Privacidad", href: "/privacy" },
    ],
    copyright: "© {year} B&L Hunter Douglas CDMX. Todos los derechos reservados.",
  },
};
