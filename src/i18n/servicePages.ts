import { softwareEs, softwareEn } from "./software";
import type { Language, MetaContent, ServiceId, Step } from "./content";

export type FeatureContent =
  | { kind: "anatomy"; title: string; intro: string; items: Step[] }
  | {
      kind: "beforeAfter";
      title: string;
      intro: string;
      before: { title: string; items: string[] };
      after: { title: string; items: string[] };
    }
  | { kind: "journey"; title: string; intro: string; items: Step[]; backOffice: string }
  | { kind: "rules"; title: string; intro: string; items: Step[]; note: string };

export interface ServicePageContent {
  meta: MetaContent;
  h1: string;
  lead: string;
  needs: string[];
  scope: { initial: string[]; extensions: string[]; note: string };
  feature: FeatureContent;
  examples: Step[];
  process: Step[];
  deliverables: string[];
  faq: { q: string; a: string }[];
  contactIntro: string;
}

export interface ServicePageLabels {
  breadcrumb: string;
  secondaryCta: string;
  needsTitle: string;
  scopeTitle: string;
  initialTitle: string;
  extensionsTitle: string;
  illustrative: string;
  examplesTitle: string;
  examplesNote: string;
  processTitle: string;
  deliverablesTitle: string;
  faqTitle: string;
  relatedTitle: string;
}

export const servicePageLabels: Record<Language, ServicePageLabels> = {
  es: {
    breadcrumb: "Ruta de navegación",
    secondaryCta: "Ver qué incluye",
    needsTitle: "¿Es para tu negocio?",
    scopeTitle: "Qué puede incluir",
    initialTitle: "Alcance inicial",
    extensionsTitle: "Ampliaciones posibles",
    illustrative: "Ejemplo ilustrativo",
    examplesTitle: "Ejemplos de uso",
    examplesNote: "Escenarios ilustrativos para explicar el servicio. No son proyectos realizados para clientes.",
    processTitle: "Cómo lo trabajamos",
    deliverablesTitle: "Entregables",
    faqTitle: "Preguntas frecuentes",
    relatedTitle: "Servicios relacionados",
  },
  en: {
    breadcrumb: "Breadcrumb",
    secondaryCta: "See what's included",
    needsTitle: "Is it right for your business?",
    scopeTitle: "What it can include",
    initialTitle: "Initial scope",
    extensionsTitle: "Possible extensions",
    illustrative: "Illustrative example",
    examplesTitle: "Use cases",
    examplesNote: "Illustrative scenarios to explain the service. They are not projects delivered for clients.",
    processTitle: "How we approach it",
    deliverablesTitle: "Deliverables",
    faqTitle: "Frequently asked questions",
    relatedTitle: "Related services",
  },
};

const es: Record<ServiceId, ServicePageContent> = {
  software: softwareEs,
  web: {
    meta: {
      title: "Diseño y desarrollo web a la medida | Lumen",
      description:
        "Landing pages y sitios web a la medida: estrategia de contenido, diseño, desarrollo adaptable y bases técnicas para SEO y medición.",
    },
    h1: "Diseño y desarrollo web a la medida de tu negocio",
    lead: "Creamos landing pages y sitios web que explican lo que haces, reflejan tu marca y facilitan que tus visitantes den el siguiente paso.",
    needs: [
      "Aún no tienes sitio web y necesitas una presencia profesional.",
      "Tu sitio actual no explica bien lo que haces o no se ve bien en el celular.",
      "Vas a lanzar un servicio o una campaña y necesitas una landing page enfocada.",
      "Quieres que tus visitantes te contacten o pidan una cotización con facilidad.",
      "Planeas conectar tu sitio con otras herramientas más adelante.",
    ],
    scope: {
      initial: [
        "Definición de objetivos, público y acción principal.",
        "Estructura y redacción base del contenido a partir de tu información.",
        "Diseño a la medida para escritorio y móvil.",
        "Desarrollo adaptable con un canal de contacto.",
        "Bases técnicas de SEO y medición.",
      ],
      extensions: [
        "Páginas adicionales, blog o versión en otro idioma.",
        "Administrador para editar textos e imágenes.",
        "Conexión con CRM, reservas o automatizaciones.",
        "Tienda en línea con Shopify.",
        "Asistente con IA para preguntas frecuentes.",
      ],
      note: "Cada proyecto empieza con lo que tu negocio necesita hoy. Las ampliaciones se definen y cotizan por separado.",
    },
    feature: {
      kind: "anatomy",
      title: "Anatomía de una landing page",
      intro: "Así podría organizarse una landing page para un negocio de servicios. Cada sección responde una pregunta del visitante.",
      items: [
        { title: "Encabezado", text: "Qué haces, para quién y cuál es el siguiente paso." },
        { title: "Servicios", text: "Lo que ofreces, explicado con el lenguaje de tus clientes." },
        { title: "Cómo funciona", text: "Qué pasa después de que alguien te contacta." },
        { title: "Preguntas frecuentes", text: "Las dudas que hoy respondes por teléfono o mensaje." },
        { title: "Contacto", text: "Un formulario o canal claro, fácil de encontrar." },
      ],
    },
    examples: [
      { title: "Landing page para un negocio de servicios", text: "Una página enfocada en explicar el servicio y recibir solicitudes de cotización." },
      { title: "Sitio para un consultorio o estudio", text: "Servicios, equipo, ubicación y un acceso claro para pedir una cita." },
      { title: "Página de lanzamiento", text: "Una página temporal para presentar un producto, evento o campaña y medir el interés." },
    ],
    process: [
      { title: "Descubrimiento", text: "Objetivos, público, referencias y contenido disponible." },
      { title: "Estructura y contenido", text: "Mapa del sitio y jerarquía de cada página." },
      { title: "Diseño", text: "Propuesta visual para escritorio y móvil, revisada contigo." },
      { title: "Desarrollo", text: "Construcción, pruebas en dispositivos y ajustes de rendimiento." },
      { title: "Lanzamiento", text: "Revisión final, publicación y guía de uso." },
    ],
    deliverables: [
      "Sitio o landing page lista para publicarse.",
      "Diseño adaptable a escritorio, tablet y móvil.",
      "Configuración base de SEO y medición.",
      "Guía para actualizar el contenido acordado.",
    ],
    faq: [
      {
        q: "¿Cuánto tarda un sitio web?",
        a: "Depende del número de páginas, del contenido disponible y de las integraciones. Al definir el alcance te compartimos un calendario estimado.",
      },
      {
        q: "¿Necesito tener los textos y fotografías listos?",
        a: "Ayuda tenerlos, pero no es indispensable. Podemos estructurar el contenido contigo a partir de tu información y señalar qué materiales faltan.",
      },
      {
        q: "¿Podré editar el sitio después?",
        a: "Si lo necesitas, se puede incluir un administrador de contenidos o una guía para actualizar lo acordado. Lo definimos en el alcance.",
      },
      {
        q: "¿El sitio aparecerá en Google?",
        a: "Lo construimos con bases técnicas de SEO, pero el posicionamiento también depende del contenido, la competencia y el tiempo. No prometemos posiciones específicas.",
      },
      {
        q: "¿Puedo empezar con una landing page y crecer después?",
        a: "Sí. Diseñamos la base pensando en futuras páginas, integraciones o una tienda en línea.",
      },
    ],
    contactIntro: "Cuéntanos sobre tu negocio y qué debe lograr tu sitio. Te proponemos un alcance inicial.",
  },
  integrations: {
    meta: {
      title: "Integraciones y automatización de procesos | Lumen",
      description:
        "Conectamos formularios, CRM, calendarios y notificaciones para organizar solicitudes, actualizar información y dar seguimiento a tus procesos.",
    },
    h1: "Integraciones y automatización para los procesos de tu negocio",
    lead: "Conectamos tus herramientas y diseñamos flujos para organizar solicitudes, actualizar información y dar seguimiento a tus procesos.",
    needs: [
      "Copias a mano datos de formularios, correos o mensajes a una hoja de cálculo.",
      "Las solicitudes se pierden o tardan en llegar a la persona correcta.",
      "Coordinar una cita te toma varios mensajes de ida y vuelta.",
      "Tu equipo usa varias herramientas que no comparten información.",
      "No tienes claro en qué etapa está cada prospecto.",
    ],
    scope: {
      initial: [
        "Mapeo del proceso actual y del flujo propuesto.",
        "Un flujo prioritario, por ejemplo: solicitud, registro y aviso al equipo.",
        "Conexión entre las herramientas que ya usas, cuando lo permiten.",
        "Pruebas con datos de ejemplo y manejo de errores.",
        "Documentación del flujo y capacitación.",
      ],
      extensions: [
        "Flujos para otras áreas del negocio.",
        "Reservas con calendario y recordatorios.",
        "Sincronización en ambos sentidos entre herramientas.",
        "Reportes con la información del flujo.",
        "Asistente con IA como punto de entrada.",
      ],
      note: "Empezamos por el flujo con más impacto en tu operación y sumamos los demás por etapas.",
    },
    feature: {
      kind: "beforeAfter",
      title: "La misma solicitud, de dos maneras",
      intro: "Cómo cambia la gestión de una solicitud cuando las herramientas están conectadas.",
      before: {
        title: "A mano",
        items: [
          "Revisas el correo y copias los datos a una hoja.",
          "Respondes cuando tienes un momento libre.",
          "Coordinas la cita por mensajes.",
          "Avisas al equipo por otro canal.",
        ],
      },
      after: {
        title: "Con un flujo conectado",
        items: [
          "La solicitud se registra en el CRM con sus datos.",
          "La persona recibe una confirmación al momento.",
          "La cita queda en el calendario compartido.",
          "El equipo recibe un aviso con el contexto.",
        ],
      },
    },
    examples: [
      {
        title: "Una solicitud que se registra y asigna automáticamente",
        text: "El formulario crea el prospecto en el CRM y lo asigna a la persona responsable según el servicio solicitado.",
      },
      { title: "Reservas con confirmación y recordatorio", text: "La cita se agenda en el calendario y la persona recibe una confirmación y un recordatorio." },
      { title: "Pedidos que avisan al equipo", text: "Cada pedido nuevo genera una tarea de preparación y actualiza una hoja de control." },
    ],
    process: [
      { title: "Mapeo", text: "Documentamos cómo fluye hoy la información y dónde se atora." },
      { title: "Diseño del flujo", text: "Definimos disparadores, pasos, responsables y qué pasa si algo falla." },
      { title: "Implementación", text: "Conectamos las herramientas y configuramos cada paso." },
      { title: "Pruebas", text: "Validamos con datos de ejemplo antes de usarlo con clientes reales." },
      { title: "Puesta en marcha", text: "Activamos el flujo, capacitamos al equipo y revisamos su funcionamiento." },
    ],
    deliverables: [
      "Diagrama del flujo y sus responsables.",
      "Flujo configurado y probado en tus herramientas.",
      "Avisos cuando un paso falla.",
      "Documentación y capacitación para tu equipo.",
    ],
    faq: [
      {
        q: "¿Qué herramientas se pueden conectar?",
        a: "Muchas herramientas de formularios, CRM, calendarios, correo y hojas de cálculo permiten integrarse. Revisamos las tuyas antes de proponer el flujo.",
      },
      {
        q: "¿Tengo que cambiar de herramientas?",
        a: "No necesariamente. Preferimos trabajar con lo que ya usas y solo sugerimos cambios cuando una herramienta limita el proceso.",
      },
      {
        q: "¿Qué pasa si una integración falla?",
        a: "Diseñamos avisos y pasos de respaldo para que tu equipo sepa cuándo revisar algo manualmente.",
      },
      {
        q: "¿Las plataformas tienen costo?",
        a: "Algunas herramientas de automatización o CRM tienen planes de pago propios. Te los señalamos antes de decidir.",
      },
    ],
    contactIntro: "Cuéntanos qué tareas repites cada semana y qué herramientas usas. Te proponemos un primer flujo.",
  },
  ecommerce: {
    meta: {
      title: "Tiendas en línea con Shopify | Lumen",
      description:
        "Diseñamos, implementamos y mejoramos tiendas en Shopify: catálogo, colecciones, diseño, pagos y envíos según el proyecto, y capacitación.",
    },
    h1: "Tiendas en línea con Shopify, diseñadas para tu marca",
    lead: "Diseñamos, implementamos y mejoramos tiendas en Shopify que combinan la identidad de tu marca con una experiencia de compra clara y una administración práctica.",
    needs: [
      "Vendes por redes sociales o mensajes y quieres un catálogo ordenado.",
      "Vas a abrir tu primera tienda en línea.",
      "Ya tienes una tienda en Shopify y quieres mejorar su diseño o estructura.",
      "Tu catálogo creció y la navegación ya no es clara.",
      "Quieres conectar la tienda con otras herramientas del negocio.",
    ],
    scope: {
      initial: [
        "Estructura de catálogo, colecciones y navegación.",
        "Diseño y personalización de la tienda con tu identidad.",
        "Carga o migración inicial de productos acordada.",
        "Configuración de pagos y envíos según el proyecto.",
        "Capacitación para administrar productos y pedidos.",
      ],
      extensions: [
        "Escaparate a la medida conectado a Shopify.",
        "Integraciones con inventario, facturación o CRM.",
        "Automatizaciones para pedidos y avisos.",
        "Asistente para recomendar productos.",
        "Versión en otro idioma o moneda.",
      ],
      note: "Pagos, envíos e impuestos dependen de tu país, de tu plan de Shopify y de los proveedores que elijas.",
    },
    feature: {
      kind: "journey",
      title: "El recorrido de una compra",
      intro: "Cómo se organiza una tienda por colecciones, del primer clic al pago en el checkout de Shopify.",
      items: [
        { title: "Inicio", text: "Colecciones destacadas y la propuesta de tu marca." },
        { title: "Colección", text: "Productos agrupados y filtros útiles." },
        { title: "Producto", text: "Fotos, variantes, precio y disponibilidad." },
        { title: "Carrito", text: "Un resumen claro antes de pagar." },
        { title: "Checkout", text: "Pago en el checkout seguro de Shopify." },
      ],
      backOffice: "Detrás de la tienda: pedidos, inventario y clientes en el panel de Shopify.",
    },
    examples: [
      { title: "Una tienda Shopify organizada por colecciones", text: "Un catálogo de café dividido por origen, método de preparación y accesorios." },
      { title: "De vender por mensajes a una tienda en línea", text: "Un negocio que vendía por redes sociales ordena su catálogo y recibe pedidos con pago en línea." },
      { title: "Rediseño de una tienda existente", text: "Nueva navegación y fichas de producto más claras, conservando pedidos y clientes registrados." },
    ],
    process: [
      { title: "Diagnóstico", text: "Catálogo, operación de envíos y formas de cobro." },
      { title: "Estructura", text: "Colecciones, navegación y fichas de producto." },
      { title: "Diseño", text: "Personalización de la tienda con tu identidad." },
      { title: "Implementación", text: "Productos, pagos, envíos y las apps necesarias." },
      { title: "Lanzamiento y capacitación", text: "Pedido de prueba, publicación y guía de administración." },
    ],
    deliverables: [
      "Tienda Shopify configurada y personalizada.",
      "Catálogo organizado en colecciones.",
      "Pedido de prueba verificado antes del lanzamiento.",
      "Capacitación y guía para administrar la tienda.",
    ],
    faq: [
      {
        q: "¿Por qué Shopify?",
        a: "Resuelve catálogo, pagos, inventario y pedidos de forma confiable, y te permite administrar el día a día de la tienda por tu cuenta.",
      },
      { q: "¿Pueden trabajar con mi tienda actual?", a: "Sí. Podemos rediseñar, reorganizar o mejorar una tienda existente." },
      {
        q: "¿Quién paga la suscripción de Shopify?",
        a: "La tienda y su plan quedan a nombre de tu negocio. Los costos de Shopify, de las apps y las comisiones de pago son independientes de nuestro servicio.",
      },
      {
        q: "¿Garantizan ventas?",
        a: "No. Construimos una tienda clara y bien estructurada; las ventas también dependen de tu producto, tus precios, la promoción y la operación.",
      },
    ],
    contactIntro: "Cuéntanos qué vendes y cómo vendes hoy. Te proponemos la estructura inicial de tu tienda.",
  },
  ai: {
    meta: {
      title: "Inteligencia artificial para tu negocio | Lumen",
      description:
        "Asistentes con IA para atención, preguntas frecuentes, recomendaciones y agendamiento, con transferencia a una persona cuando se necesita.",
    },
    h1: "Inteligencia artificial para la atención y los procesos de tu negocio",
    lead: "Diseñamos asistentes con IA que responden preguntas frecuentes, orientan a tus clientes y proponen un siguiente paso, con límites claros y una persona disponible cuando hace falta.",
    needs: [
      "Respondes las mismas preguntas una y otra vez.",
      "Recibes consultas fuera de horario que se quedan sin respuesta.",
      "Tus clientes necesitan orientación para elegir un producto o servicio.",
      "Quieres ordenar las solicitudes antes de que lleguen a tu equipo.",
    ],
    scope: {
      initial: [
        "Objetivos, temas y límites del asistente.",
        "Base de conocimiento con información aprobada por tu negocio.",
        "Asistente en tu sitio web.",
        "Transferencia a una persona por el canal acordado.",
        "Pruebas con preguntas reales y ajustes.",
      ],
      extensions: [
        "Canales de mensajería adicionales.",
        "Recomendaciones conectadas a tu catálogo.",
        "Agendamiento conectado a tu calendario.",
        "Registro de conversaciones en tu CRM.",
      ],
      note: "El asistente responde con la información que tu negocio aprueba. No sustituye a tu equipo: lo apoya en las consultas repetitivas.",
    },
    feature: {
      kind: "rules",
      title: "Cómo decide el asistente",
      intro: "Cada conversación sigue reglas definidas contigo antes del lanzamiento.",
      items: [
        { title: "Responde", text: "Preguntas frecuentes con información aprobada: horarios, servicios y políticas." },
        { title: "Propone un siguiente paso", text: "Recomienda una opción, comparte un enlace o inicia una solicitud de cita." },
        { title: "Deriva a una persona", text: "Cuando no tiene la respuesta, el tema es delicado o el cliente lo pide." },
      ],
      note: "Revisamos las conversaciones y actualizamos la información según el plan acordado.",
    },
    examples: [
      {
        title: "Un asistente que responde consultas y deriva una oportunidad al equipo",
        text: "Resuelve dudas sobre los servicios y, cuando detecta una solicitud para empresa, pasa los datos a ventas.",
      },
      { title: "Recomendaciones de producto", text: "Pregunta cómo usará el producto el cliente y sugiere opciones del catálogo." },
      { title: "Preguntas frecuentes fuera de horario", text: "Responde horarios, ubicación y políticas, y deja la consulta registrada para el equipo." },
    ],
    process: [
      { title: "Objetivos y límites", text: "Qué debe resolver el asistente y qué no." },
      { title: "Conocimiento", text: "Reunimos y validamos la información que usará." },
      { title: "Diseño de la conversación", text: "Tono, flujos y criterios para transferir a una persona." },
      { title: "Implementación y pruebas", text: "Probamos con preguntas reales, incluidos casos difíciles." },
      { title: "Seguimiento", text: "Revisamos conversaciones y ajustamos según el plan acordado." },
    ],
    deliverables: [
      "Asistente configurado en el canal acordado.",
      "Base de conocimiento documentada.",
      "Reglas de transferencia a una persona.",
      "Guía para actualizar la información.",
    ],
    faq: [
      {
        q: "¿El asistente puede equivocarse?",
        a: "Sí, como cualquier sistema de IA. Por eso limitamos sus temas, usamos información aprobada, lo probamos antes de lanzarlo y definimos cuándo debe transferir a una persona.",
      },
      {
        q: "¿Reemplaza a mi equipo?",
        a: "No. Está pensado para resolver consultas repetitivas y ordenar solicitudes, para que tu equipo dedique su tiempo a lo que requiere criterio humano.",
      },
      {
        q: "¿Qué información usa?",
        a: "La que tu negocio aprueba: servicios, políticas, horarios o catálogo. No lo conectamos a otros sistemas sin tu autorización.",
      },
      {
        q: "¿Qué pasa con los datos de mis clientes?",
        a: "Definimos qué datos se recopilan, dónde se guardan y quién tiene acceso, según las herramientas que elijas.",
      },
      {
        q: "¿Tiene costos de uso?",
        a: "Los servicios de IA y mensajería suelen cobrar según el uso. Te explicamos los costos estimados de las plataformas antes de implementar.",
      },
    ],
    contactIntro: "Cuéntanos qué preguntas recibes con más frecuencia y por qué canales. Te proponemos el alcance del asistente.",
  },
};

const en: Record<ServiceId, ServicePageContent> = {
  software: softwareEn,
  web: {
    meta: {
      title: "Custom web design & development | Lumen",
      description:
        "Custom landing pages and websites: content strategy, design, responsive development and technical foundations for SEO and analytics.",
    },
    h1: "Web design and development tailored to your business",
    lead: "We build landing pages and websites that explain what you do, reflect your brand and make it easy for visitors to take the next step.",
    needs: [
      "You don't have a website yet and need a professional presence.",
      "Your current site doesn't explain what you do or doesn't work well on phones.",
      "You're launching a service or campaign and need a focused landing page.",
      "You want visitors to contact you or request a quote easily.",
      "You plan to connect your site with other tools later on.",
    ],
    scope: {
      initial: [
        "Goals, audience and primary action.",
        "Content structure and base copy built from your information.",
        "Custom design for desktop and mobile.",
        "Responsive development with a contact channel.",
        "Technical foundations for SEO and analytics.",
      ],
      extensions: [
        "Additional pages, a blog or another language.",
        "A content manager to edit text and images.",
        "Connections to a CRM, bookings or automations.",
        "An online store with Shopify.",
        "An AI assistant for common questions.",
      ],
      note: "Every project starts with what your business needs today. Extensions are scoped and quoted separately.",
    },
    feature: {
      kind: "anatomy",
      title: "Anatomy of a landing page",
      intro: "This is how a landing page for a service business could be organized. Each section answers a visitor's question.",
      items: [
        { title: "Header", text: "What you do, who it's for and what the next step is." },
        { title: "Services", text: "What you offer, in your customers' own words." },
        { title: "How it works", text: "What happens after someone gets in touch." },
        { title: "FAQ", text: "The questions you currently answer by phone or message." },
        { title: "Contact", text: "A clear form or channel that's easy to find." },
      ],
    },
    examples: [
      { title: "A landing page for a service business", text: "A page focused on explaining the service and receiving quote requests." },
      { title: "A website for a practice or studio", text: "Services, team, location and a clear way to request an appointment." },
      { title: "A launch page", text: "A temporary page to present a product, event or campaign and gauge interest." },
    ],
    process: [
      { title: "Discovery", text: "Goals, audience, references and available content." },
      { title: "Structure and content", text: "Sitemap and the hierarchy of each page." },
      { title: "Design", text: "A visual proposal for desktop and mobile, reviewed with you." },
      { title: "Development", text: "Build, device testing and performance tuning." },
      { title: "Launch", text: "Final review, publishing and a user guide." },
    ],
    deliverables: [
      "A website or landing page ready to publish.",
      "Responsive design for desktop, tablet and mobile.",
      "Baseline SEO and analytics setup.",
      "A guide to update the agreed content.",
    ],
    faq: [
      {
        q: "How long does a website take?",
        a: "It depends on the number of pages, the content available and any integrations. Once the scope is defined, we share an estimated timeline.",
      },
      {
        q: "Do I need my copy and photos ready?",
        a: "It helps, but it isn't required. We can structure the content with you from your information and flag which materials are missing.",
      },
      {
        q: "Will I be able to edit the site later?",
        a: "If you need to, we can include a content manager or a guide to update what's agreed. We define this in the scope.",
      },
      {
        q: "Will the site show up on Google?",
        a: "We build it on solid technical SEO foundations, but rankings also depend on content, competition and time. We don't promise specific positions.",
      },
      {
        q: "Can I start with a landing page and grow later?",
        a: "Yes. We design the foundation with future pages, integrations or an online store in mind.",
      },
    ],
    contactIntro: "Tell us about your business and what your website needs to achieve. We'll propose an initial scope.",
  },
  integrations: {
    meta: {
      title: "Integrations & process automation | Lumen",
      description:
        "We connect forms, CRMs, calendars and notifications to organize requests, keep information up to date and follow through on your processes.",
    },
    h1: "Integrations and automation for your business processes",
    lead: "We connect your tools and design workflows that organize requests, keep information up to date and follow through on your processes.",
    needs: [
      "You copy data from forms, emails or messages into a spreadsheet by hand.",
      "Requests get lost or take too long to reach the right person.",
      "Booking an appointment takes several back-and-forth messages.",
      "Your team uses several tools that don't share information.",
      "You're not sure which stage each lead is at.",
    ],
    scope: {
      initial: [
        "A map of the current process and the proposed workflow.",
        "One priority workflow, for example: request, record and team alert.",
        "Connections between the tools you already use, where they allow it.",
        "Testing with sample data and error handling.",
        "Workflow documentation and training.",
      ],
      extensions: [
        "Workflows for other areas of the business.",
        "Bookings with calendar and reminders.",
        "Two-way sync between tools.",
        "Reports built from workflow data.",
        "An AI assistant as the entry point.",
      ],
      note: "We start with the workflow that has the most impact on your operations and add the rest in stages.",
    },
    feature: {
      kind: "beforeAfter",
      title: "The same request, two ways",
      intro: "How handling a request changes once your tools are connected.",
      before: {
        title: "By hand",
        items: [
          "You check your inbox and copy the details into a sheet.",
          "You reply whenever you have a free moment.",
          "You coordinate the appointment over messages.",
          "You let the team know through another channel.",
        ],
      },
      after: {
        title: "With a connected workflow",
        items: [
          "The request is recorded in the CRM with its details.",
          "The person gets a confirmation right away.",
          "The appointment lands in the shared calendar.",
          "The team gets an alert with the context.",
        ],
      },
    },
    examples: [
      {
        title: "A request that's recorded and assigned automatically",
        text: "The form creates the lead in the CRM and assigns it to the right person based on the requested service.",
      },
      { title: "Bookings with confirmation and reminder", text: "The appointment is added to the calendar and the person receives a confirmation and a reminder." },
      { title: "Orders that alert the team", text: "Each new order creates a fulfillment task and updates a tracking sheet." },
    ],
    process: [
      { title: "Mapping", text: "We document how information flows today and where it gets stuck." },
      { title: "Workflow design", text: "We define triggers, steps, owners and what happens if something fails." },
      { title: "Implementation", text: "We connect the tools and configure each step." },
      { title: "Testing", text: "We validate with sample data before using it with real customers." },
      { title: "Rollout", text: "We switch the workflow on, train the team and review how it runs." },
    ],
    deliverables: [
      "A workflow diagram with owners.",
      "A workflow configured and tested in your tools.",
      "Alerts when a step fails.",
      "Documentation and training for your team.",
    ],
    faq: [
      {
        q: "Which tools can be connected?",
        a: "Many form, CRM, calendar, email and spreadsheet tools support integrations. We review yours before proposing the workflow.",
      },
      {
        q: "Do I have to switch tools?",
        a: "Not necessarily. We prefer to work with what you already use and only suggest changes when a tool limits the process.",
      },
      {
        q: "What happens if an integration fails?",
        a: "We design alerts and fallback steps so your team knows when to check something manually.",
      },
      {
        q: "Do the platforms cost money?",
        a: "Some automation or CRM tools have their own paid plans. We point them out before you decide.",
      },
    ],
    contactIntro: "Tell us which tasks you repeat every week and which tools you use. We'll propose a first workflow.",
  },
  ecommerce: {
    meta: {
      title: "Shopify online stores | Lumen",
      description:
        "We design, build and improve Shopify stores: catalog, collections, design, payments and shipping set up to fit the project, and training.",
    },
    h1: "Shopify online stores, designed for your brand",
    lead: "We design, build and improve Shopify stores that pair your brand identity with a clear shopping experience and practical day-to-day management.",
    needs: [
      "You sell through social media or messages and want an organized catalog.",
      "You're opening your first online store.",
      "You already have a Shopify store and want to improve its design or structure.",
      "Your catalog has grown and navigation is no longer clear.",
      "You want to connect your store with other business tools.",
    ],
    scope: {
      initial: [
        "Catalog, collections and navigation structure.",
        "Store design and customization with your identity.",
        "Agreed initial product upload or migration.",
        "Payments and shipping set up to fit the project.",
        "Training to manage products and orders.",
      ],
      extensions: [
        "A custom storefront connected to Shopify.",
        "Integrations with inventory, invoicing or a CRM.",
        "Automations for orders and alerts.",
        "An assistant that recommends products.",
        "Another language or currency.",
      ],
      note: "Payments, shipping and taxes depend on your country, your Shopify plan and the providers you choose.",
    },
    feature: {
      kind: "journey",
      title: "The path to a purchase",
      intro: "How a store organized by collections works, from the first click to payment in Shopify's checkout.",
      items: [
        { title: "Home", text: "Featured collections and your brand's promise." },
        { title: "Collection", text: "Grouped products and useful filters." },
        { title: "Product", text: "Photos, variants, price and availability." },
        { title: "Cart", text: "A clear summary before paying." },
        { title: "Checkout", text: "Payment in Shopify's secure checkout." },
      ],
      backOffice: "Behind the store: orders, inventory and customers in the Shopify admin.",
    },
    examples: [
      { title: "A Shopify store organized by collections", text: "A coffee catalog split by origin, brewing method and accessories." },
      { title: "From selling over messages to an online store", text: "A business that sold through social media organizes its catalog and takes orders with online payment." },
      { title: "Redesigning an existing store", text: "New navigation and clearer product pages, keeping existing orders and customer accounts." },
    ],
    process: [
      { title: "Assessment", text: "Catalog, shipping operations and payment methods." },
      { title: "Structure", text: "Collections, navigation and product pages." },
      { title: "Design", text: "Customizing the store with your identity." },
      { title: "Implementation", text: "Products, payments, shipping and the apps you need." },
      { title: "Launch and training", text: "Test order, publishing and an admin guide." },
    ],
    deliverables: [
      "A configured, customized Shopify store.",
      "A catalog organized into collections.",
      "A test order verified before launch.",
      "Training and a guide to manage the store.",
    ],
    faq: [
      {
        q: "Why Shopify?",
        a: "It handles catalog, payments, inventory and orders reliably, and lets you run the store day to day on your own.",
      },
      { q: "Can you work with my current store?", a: "Yes. We can redesign, reorganize or improve an existing store." },
      {
        q: "Who pays for the Shopify subscription?",
        a: "The store and its plan are in your business's name. Shopify, app and payment processing costs are separate from our service.",
      },
      {
        q: "Do you guarantee sales?",
        a: "No. We build a clear, well-structured store; sales also depend on your product, pricing, promotion and operations.",
      },
    ],
    contactIntro: "Tell us what you sell and how you sell it today. We'll propose your store's initial structure.",
  },
  ai: {
    meta: {
      title: "AI for your business | Lumen",
      description:
        "AI assistants for customer support, FAQs, recommendations and scheduling, with handoff to a person when needed.",
    },
    h1: "Artificial intelligence for your business's support and processes",
    lead: "We design AI assistants that answer common questions, guide your customers and suggest a next step, with clear limits and a person available when needed.",
    needs: [
      "You answer the same questions over and over.",
      "You get after-hours inquiries that go unanswered.",
      "Your customers need guidance to choose a product or service.",
      "You want requests organized before they reach your team.",
    ],
    scope: {
      initial: [
        "The assistant's goals, topics and limits.",
        "A knowledge base with information approved by your business.",
        "An assistant on your website.",
        "Handoff to a person through the agreed channel.",
        "Testing with real questions and adjustments.",
      ],
      extensions: [
        "Additional messaging channels.",
        "Recommendations connected to your catalog.",
        "Scheduling connected to your calendar.",
        "Conversation logging in your CRM.",
      ],
      note: "The assistant answers with the information your business approves. It doesn't replace your team: it supports it with repetitive inquiries.",
    },
    feature: {
      kind: "rules",
      title: "How the assistant decides",
      intro: "Every conversation follows rules defined with you before launch.",
      items: [
        { title: "Answers", text: "Common questions with approved information: hours, services and policies." },
        { title: "Suggests a next step", text: "Recommends an option, shares a link or starts an appointment request." },
        { title: "Hands off to a person", text: "When it doesn't have the answer, the topic is sensitive or the customer asks." },
      ],
      note: "We review conversations and update the information according to the agreed plan.",
    },
    examples: [
      {
        title: "An assistant that answers questions and passes an opportunity to the team",
        text: "It answers questions about services and, when it spots a corporate request, passes the details to sales.",
      },
      { title: "Product recommendations", text: "It asks how the customer will use the product and suggests options from the catalog." },
      { title: "After-hours FAQs", text: "It answers hours, location and policies, and logs the inquiry for the team." },
    ],
    process: [
      { title: "Goals and limits", text: "What the assistant should handle and what it shouldn't." },
      { title: "Knowledge", text: "We gather and validate the information it will use." },
      { title: "Conversation design", text: "Tone, flows and criteria for handing off to a person." },
      { title: "Implementation and testing", text: "We test with real questions, including difficult cases." },
      { title: "Follow-up", text: "We review conversations and adjust according to the agreed plan." },
    ],
    deliverables: [
      "An assistant set up on the agreed channel.",
      "A documented knowledge base.",
      "Rules for handing off to a person.",
      "A guide to update the information.",
    ],
    faq: [
      {
        q: "Can the assistant make mistakes?",
        a: "Yes, like any AI system. That's why we limit its topics, use approved information, test it before launch and define when it must hand off to a person.",
      },
      {
        q: "Does it replace my team?",
        a: "No. It's meant to handle repetitive inquiries and organize requests, so your team can spend its time on what needs human judgment.",
      },
      {
        q: "What information does it use?",
        a: "Whatever your business approves: services, policies, hours or catalog. We don't connect it to other systems without your authorization.",
      },
      {
        q: "What happens to my customers' data?",
        a: "We define which data is collected, where it's stored and who has access, based on the tools you choose.",
      },
      {
        q: "Are there usage costs?",
        a: "AI and messaging services usually charge by usage. We explain the platforms' estimated costs before implementation.",
      },
    ],
    contactIntro: "Tell us which questions you get most often and through which channels. We'll propose the assistant's scope.",
  },
};

export const servicePages: Record<Language, Record<ServiceId, ServicePageContent>> = { es, en };
