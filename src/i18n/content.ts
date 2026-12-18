export type Language = "es" | "en";

export type ServiceId = "web" | "integrations" | "ecommerce" | "ai" | "software";

export interface ServiceContent {
  id: ServiceId;
  /** Full service name, shown on cards and service pages. */
  name: string;
  /** Compact name for the hero bar and form chips. */
  short: string;
  /** Business area the service covers; links the hero bar into one chain. */
  role: string;
  headline: string;
  description: string;
  /** Full list for the service page; cards show the first `CARD_POINTS`. */
  points: string[];
  /** Descriptive link text to the service page. */
  link: string;
}

export interface MetaContent {
  title: string;
  description: string;
}

export interface Step {
  title: string;
  text: string;
}

export interface Content {
  meta: MetaContent;
  notFound: { meta: MetaContent; title: string; text: string; cta: string };
  skipLink: string;
  nav: { services: string; about: string; contact: string; label: string; home: string };
  languageToggle: { label: string; switchTo: string };
  hero: {
    brandLine: string;
    title: [string, string];
    description: string;
    primaryCta: string;
    secondaryCta: string;
    servicesNav: string;
    video: { label: string; play: string; pause: string };
  };
  services: { title: string; intro: string; items: ServiceContent[] };
  demo: {
    pause: string;
    play: string;
    replay: string;
    software: { label: string; description: string; stages: [string, string, string, string] };
    web: {
      label: string;
      description: string;
      brand: string;
      nav: string[];
      contact: string;
      heroTitle: string;
      heroText: string;
      heroCta: string;
      tiles: string[];
      adapted: string;
    };
    flow: {
      label: string;
      description: string;
      requestLabel: string;
      requestPerson: string;
      requestDetail: string;
      statuses: string[];
      stages: { title: string; tool: string; result: string }[];
    };
    ecommerce: {
      label: string;
      description: string;
      steps: [string, string, string, string];
      store: string;
      collections: string;
      collection: string;
      products: { name: string; note: string; price: string }[];
      size: string;
      sizes: [string, string];
      grind: string;
      grindValue: string;
      add: string;
      added: string;
      cart: string;
      subtotal: string;
      shipping: string;
      checkout: string;
      processing: string;
      confirmed: string;
      confirmedDetail: string;
    };
    ai: {
      label: string;
      description: string;
      assistant: string;
      status: string;
      messages: { from: "user" | "bot"; text: string }[];
      slots: string[];
      booking: { title: string; detail: string };
      inputPlaceholder: string;
    };
  };
  about: {
    eyebrow: string;
    statement: string;
    title: string;
    intro: string;
    steps: Step[];
    supportNote: string;
  };
  contact: {
    title: string;
    intro: string;
    pending: string;
    channels: {
      whatsapp: { title: string; text: string; message: string };
      booking: { title: string; text: string };
      email: { title: string; text: string };
    };
    form: {
      title: string;
      name: string;
      email: string;
      company: string;
      optional: string;
      services: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      submitting: string;
      success: string;
      errors: { name: string; email: string; message: string; summary: string };
      failure: string;
      notConfigured: string;
    };
  };
  footer: {
    tagline: string;
    servicesTitle: string;
    siteTitle: string;
    rights: string;
  };
}

/** Cards stay light: the service page lists every point. */
export const CARD_POINTS = 4;

const servicesEs: ServiceContent[] = [
  {
    id: "web",
    name: "Diseño y desarrollo web",
    short: "Diseño web",
    role: "Presencia",
    headline: "Convierte visitas en ventas.",
    description:
      "Mostramos tus servicios, resolvemos las dudas más frecuentes y facilitamos que te pidan una cotización desde el celular.",
    points: [
      "Catálogos y cotizaciones.",
      "Diseño a la medida y experiencia de usuario.",
      "Desarrollo adaptable a diferentes dispositivos.",
      "Preparación para buscadores y análisis de visitas.",
      "Preparación para futuras integraciones.",
    ],
    link: "Conoce el servicio de diseño web",
  },
  {
    id: "integrations",
    name: "Integraciones y automatización",
    short: "Automatización",
    role: "Operación",
    headline: "Menos tareas manuales. Más tiempo para ti.",
    description:
      "Cuando llega una solicitud, tus herramientas pueden registrar al cliente, avisar al equipo y programar el seguimiento.",
    points: [
      "Registro de clientes desde tus formularios.",
      "Reservas, calendarios y confirmaciones.",
      "Notificaciones y asignación de tareas.",
      "Sincronización de información entre herramientas.",
      "Seguimiento de prospectos y procesos internos.",
    ],
    link: "Conoce integraciones y automatización",
  },
  {
    id: "ecommerce",
    name: "E-commerce",
    short: "E-commerce",
    role: "Ventas",
    headline: "Vende en línea y gestiona cada pedido.",
    description:
      "Creamos o mejoramos tu tienda en Shopify. Tus clientes pueden elegir, pagar y recibir confirmación mientras tú controlas pedidos y existencias.",
    points: [
      "Estructura de catálogo, colecciones y navegación.",
      "Diseño y personalización de la tienda.",
      "Configuración de pagos y envíos según el proyecto.",
      "Herramientas para pedidos e inventario.",
      "Integraciones y capacitación para administrar la tienda.",
    ],
    link: "Conoce el servicio de e-commerce",
  },
  {
    id: "ai",
    name: "Inteligencia artificial para tu negocio",
    short: "Inteligencia artificial",
    role: "Atención",
    headline: "Responde preguntas y agenda citas con IA.",
    description: "Un asistente puede resolver dudas sobre tus servicios, consultar horarios y pasar la conversación a tu equipo cuando haga falta.",
    points: [
      "Asistentes de atención y preguntas frecuentes.",
      "Recomendaciones de productos o servicios.",
      "Agendamiento y seguimiento.",
      "Transferencia a una persona cuando se necesita.",
    ],
    link: "Conoce la IA para tu negocio",
  },
  {
    id: "software", name: "Software a medida", short: "Software", role: "Gestión",
    headline: "Software que se adapta a tu forma de trabajar.",
    description: "Si para saber qué falta por entregar tienes que abrir tres archivos, podemos reunir pedidos, pagos y existencias en un solo sistema.",
    points: [
      "Órdenes de trabajo para un taller.",
      "Control de inventario por sucursal.",
      "Reportes de ventas y saldos pendientes.",
      "Integraciones con las herramientas que ya utilizas.",
    ],
    link: "Explora el software a medida",
  },
];

const servicesEn: ServiceContent[] = [
  {
    id: "web",
    name: "Web design & development",
    short: "Web design",
    role: "Presence",
    headline: "Turn visits into sales.",
    description:
      "We show what you offer, answer common questions and make it easy for visitors to request a quote from their phone.",
    points: [
      "Catalogs and quotes.",
      "Custom design and user experience.",
      "Responsive development for every device.",
      "Search engine and visitor analytics setup.",
      "Ready for future integrations.",
    ],
    link: "Explore web design & development",
  },
  {
    id: "integrations",
    name: "Integrations & automation",
    short: "Automation",
    role: "Operations",
    headline: "Less manual work. More time for you.",
    description:
      "When a request comes in, your tools can record customer details, alert your team and schedule a follow-up.",
    points: [
      "Customer records created from form entries.",
      "Bookings, calendars and confirmations.",
      "Notifications and task assignment.",
      "Data sync between tools.",
      "Lead and internal process follow-up.",
    ],
    link: "Explore integrations & automation",
  },
  {
    id: "ecommerce",
    name: "E-commerce",
    short: "E-commerce",
    role: "Sales",
    headline: "Sell online and manage every order.",
    description:
      "We build or improve your Shopify store. Customers can choose, pay and receive confirmation while you manage orders and stock.",
    points: [
      "Catalog, collections and navigation structure.",
      "Store design and customization.",
      "Payments and shipping set up to fit the project.",
      "Tools for orders and inventory.",
      "Integrations and training to run your store.",
    ],
    link: "Explore e-commerce",
  },
  {
    id: "ai",
    name: "AI for your business",
    short: "Artificial intelligence",
    role: "Support",
    headline: "Answer questions and book appointments with AI.",
    description: "An assistant can answer service questions, check availability and hand the conversation to your team when needed.",
    points: [
      "Support and FAQ assistants.",
      "Product or service recommendations.",
      "Scheduling and follow-up.",
      "Handoff to a person when needed.",
    ],
    link: "Explore AI for your business",
  },
  {
    id: "software", name: "Custom software", short: "Software", role: "Management",
    headline: "Software that fits the way you work.",
    description: "If you open three spreadsheets to check what’s due for delivery, we can bring orders, payments and stock into one system.",
    points: [
      "Work orders for a repair shop.",
      "Stock levels by location.",
      "Sales reports and outstanding balances.",
      "Integrations with the tools you already use.",
    ],
    link: "Explore custom software",
  },
];

export const content: Record<Language, Content> = {
  es: {
    meta: {
      title: "Desarrollo web, software a medida y automatización con IA | Lumen",
      description:
        "Creamos páginas web interactivas, tiendas en línea y software a medida. Conectamos tus herramientas para automatizar pedidos, inventarios y atención al cliente.",
    },
    notFound: {
      meta: { title: "Página no encontrada | Lumen", description: "La página que buscas no existe." },
      title: "No encontramos esta página.",
      text: "Puede que el enlace haya cambiado. Vuelve al inicio para ver nuestros servicios.",
      cta: "Volver al inicio",
    },
    skipLink: "Saltar al contenido",
    nav: { services: "Servicios", about: "Nosotros", contact: "Contacto", label: "Principal", home: "Inicio" },
    languageToggle: { label: "Idioma", switchTo: "Switch to English" },
    hero: {
      brandLine: "Desarrollo de software y automatización con IA",
      title: ["Digitalizamos tu negocio.", "Simplificamos tu operación."],
      description:
        "Creamos páginas web interactivas, tiendas en línea y software a medida. Conectamos tus herramientas para automatizar pedidos, inventarios y atención al cliente.",
      primaryCta: "Hablemos de tu proyecto",
      secondaryCta: "Explorar servicios",
      servicesNav: "Servicios",
      video: {
        label:
          "Video: en un estudio oscuro, paneles de cristal flotan y se unen formando una interfaz con una tienda, un chat y un mapa conectados.",
        play: "Reproducir video",
        pause: "Pausar video",
      },
    },
    services: {
      title: "¿Qué quieres mejorar en tu negocio?",
      intro: "Elige un objetivo para ver cómo lo resolveríamos.",
      items: servicesEs,
    },
    demo: {
      pause: "Pausar animación",
      play: "Reanudar animación",
      replay: "Repetir animación",
      software: {
        label: "De la idea a la entrega",
        description: "Nos platicas tu idea o problema, proponemos soluciones, revisamos el progreso y entregamos el software.",
        stages: ["Nos platicas tu idea o problema", "Proponemos soluciones", "Revisamos progreso", "Entregamos"],
      },
      web: {
        label: "Ejemplo ilustrativo",
        description:
          "Ejemplo ilustrativo: la landing page de una tostadora de café ficticia se muestra en escritorio y se adapta a un teléfono con el mismo contenido.",
        brand: "Casa Tueste",
        nav: ["Catas", "Cursos", "Tienda"],
        contact: "Contacto",
        heroTitle: "Catas de café para equipos y grupos",
        heroText: "Sesiones guiadas en nuestro tostador o en tu oficina.",
        heroCta: "Solicitar información",
        tiles: ["Cata guiada", "Curso de barista", "Café para oficinas"],
        adapted: "Mismo contenido, adaptado al móvil",
      },
      flow: {
        label: "Ejemplo de flujo",
        description:
          "Ejemplo de flujo: llega una solicitud desde el formulario web, se registra el prospecto en el CRM, se agenda una cita en el calendario, se envía una confirmación por correo y se notifica al equipo.",
        requestLabel: "Solicitud de ejemplo",
        requestPerson: "Laura Méndez",
        requestDetail: "Cata para un equipo de 12 personas",
        statuses: ["Nueva", "Recibida", "Registrada", "Cita agendada", "Confirmada", "Equipo notificado"],
        stages: [
          { title: "Llega una solicitud", tool: "Formulario web", result: "Datos recibidos" },
          { title: "Se registra el prospecto", tool: "CRM", result: "Etapa: nuevo prospecto" },
          { title: "Se agenda una cita", tool: "Calendario", result: "Jueves 10:00, llamada de 20 min" },
          { title: "Se envía una confirmación", tool: "Correo", result: "Confirmación enviada" },
          { title: "Se notifica al equipo", tool: "Chat del equipo", result: "Asignada a Ventas" },
        ],
      },
      ecommerce: {
        label: "Ejemplo ilustrativo",
        description:
          "Ejemplo ilustrativo: en una tienda Shopify ficticia, el cliente abre la colección Café en grano, elige un producto y su presentación, lo agrega al carrito, paga y recibe la confirmación del pedido.",
        steps: ["Colección", "Producto", "Carrito", "Pago"],
        store: "Casa Tueste",
        collections: "Colecciones",
        collection: "Café en grano",
        products: [
          { name: "Blend Sierra", note: "Chocolate, cuerpo medio", price: "$210" },
          { name: "Origen Chiapas", note: "Cítrico, ligero", price: "$240" },
          { name: "Descafeinado", note: "Caramelo, suave", price: "$220" },
        ],
        size: "Presentación",
        sizes: ["250 g", "1 kg"],
        grind: "Molienda",
        grindValue: "Prensa francesa",
        add: "Agregar al carrito",
        added: "Agregado",
        cart: "Tu carrito",
        subtotal: "Subtotal",
        shipping: "Envío calculado en el checkout",
        checkout: "Ir al pago",
        processing: "Procesando pago…",
        confirmed: "Pedido confirmado",
        confirmedDetail: "Te enviamos el recibo por correo.",
      },
      ai: {
        label: "Conversación de ejemplo",
        description:
          "Conversación de ejemplo: un cliente pregunta si hay citas el sábado para una cata, el asistente ofrece dos horarios disponibles, el cliente elige las 10:00 y el asistente agenda la cita y envía la confirmación por correo.",
        assistant: "Asistente de Casa Tueste",
        status: "En línea",
        messages: [
          { from: "user", text: "¿Tienen citas disponibles el sábado para una cata?" },
          { from: "bot", text: "¡Sí! Hay espacio a las 10:00 y a las 12:30. ¿Te reservo alguno?" },
          { from: "user", text: "A las 10, por favor." },
          { from: "bot", text: "Listo. Te envié la confirmación por correo." },
        ],
        slots: ["10:00", "12:30"],
        booking: { title: "Cita agendada", detail: "Sábado · 10:00 · Cata guiada" },
        inputPlaceholder: "Escribe un mensaje…",
      },
    },
    about: {
      eyebrow: "Nosotros",
      statement:
        "Somos un estudio de diseño y desarrollo de software. Ayudamos a negocios que venden por internet o que todavía coordinan pedidos, citas y entregas por mensajes.",
      title: "Cómo trabajamos",
      intro:
        "Empieza con un ejemplo de tu día a día. Muéstranos cómo entra un pedido y dónde se detiene. Juntos decidimos qué conviene resolver primero.",
      steps: [
        { title: "Entendemos tu negocio", text: "Conversamos sobre tus objetivos, tus clientes y las tareas que hoy te quitan tiempo." },
        { title: "Definimos la solución y su alcance", text: "Revisamos contigo la primera entrega, su costo estimado, las fechas y qué queda fuera." },
        { title: "Diseñamos la experiencia", text: "Estructura, contenido y diseño visual, revisados contigo antes de desarrollar." },
        { title: "Desarrollamos y conectamos", text: "Construimos el sitio, la tienda o los flujos y los integramos con tus herramientas." },
        { title: "Lanzamos y te capacitamos", text: "Probamos, publicamos y te enseñamos a administrar lo que necesitas." },
        { title: "Acordamos el seguimiento", text: "Identificamos dudas de uso y definimos qué ajustes conviene hacer después del lanzamiento." },
      ],
      supportNote:
        "Antes de lanzar, acordamos cómo pedir ayuda, durante cuánto tiempo y qué cubre el soporte. El mantenimiento y las nuevas funciones se cotizan según el alcance.",
    },
    contact: {
      title: "Hablemos de tu proyecto",
      intro: "Elige el canal que prefieras. Cuéntanos qué necesitas y te proponemos el siguiente paso.",
      pending: "Por configurar",
      channels: {
        whatsapp: { title: "WhatsApp", text: "Escríbenos directo", message: "Hola, me interesa digitalizar mi negocio." },
        booking: { title: "Agenda una llamada", text: "Elige el horario que te acomode" },
        email: { title: "Correo", text: "Escríbenos con calma" },
      },
      form: {
        title: "O déjanos un mensaje",
        name: "Nombre",
        email: "Correo electrónico",
        company: "Empresa",
        optional: "opcional",
        services: "¿Qué te interesa?",
        message: "Mensaje",
        messagePlaceholder: "Cuéntanos sobre tu negocio y lo que te gustaría lograr.",
        submit: "Enviar mensaje",
        submitting: "Enviando…",
        success: "¡Gracias! Recibimos tu mensaje y te responderemos pronto.",
        errors: {
          name: "Escribe tu nombre.",
          email: "Escribe un correo válido, por ejemplo nombre@empresa.com.",
          message: "Cuéntanos un poco más (mínimo 10 caracteres).",
          summary: "Revisa los campos marcados.",
        },
        failure: "No pudimos enviar tu mensaje. Inténtalo de nuevo o escríbenos por otro canal.",
        notConfigured: "El formulario aún no está conectado. Mientras tanto, contáctanos por WhatsApp, llamada o correo.",
      },
    },
    footer: {
      tagline: "Diseño web, tiendas y software para simplificar tu operación.",
      servicesTitle: "Servicios",
      siteTitle: "Sitio",
      rights: "Todos los derechos reservados.",
    },
  },
  en: {
    meta: {
      title: "Web development, custom software and AI automation | Lumen",
      description:
        "We build interactive websites, online stores and custom software. We connect your tools to automate orders, inventory updates and customer support.",
    },
    notFound: {
      meta: { title: "Page not found | Lumen", description: "The page you are looking for does not exist." },
      title: "We couldn't find this page.",
      text: "The link may have changed. Head back home to see our services.",
      cta: "Back to home",
    },
    skipLink: "Skip to content",
    nav: { services: "Services", about: "About", contact: "Contact", label: "Main", home: "Home" },
    languageToggle: { label: "Language", switchTo: "Cambiar a español" },
    hero: {
      brandLine: "Software development and AI automation",
      title: ["Bring your business online.", "Simplify daily operations."],
      description:
        "We build interactive websites, online stores and custom software. We connect your tools to automate orders, inventory updates and customer support.",
      primaryCta: "Let's talk about your project",
      secondaryCta: "Explore services",
      servicesNav: "Services",
      video: {
        label:
          "Video: in a dark studio, glass panels float and come together into an interface with a store, a chat and a map connected.",
        play: "Play video",
        pause: "Pause video",
      },
    },
    services: {
      title: "What would you like to improve?",
      intro: "Pick a goal to see how we would approach it.",
      items: servicesEn,
    },
    demo: {
      pause: "Pause animation",
      play: "Resume animation",
      replay: "Replay animation",
      software: {
        label: "From idea to delivery",
        description: "You share your idea or problem, we propose solutions, review progress together and deliver your software.",
        stages: ["You share your idea or problem", "We propose solutions", "We review progress", "We deliver"],
      },
      web: {
        label: "Illustrative example",
        description:
          "Illustrative example: the landing page of a fictional coffee roaster shown on desktop and adapted to a phone with the same content.",
        brand: "Casa Tueste",
        nav: ["Tastings", "Courses", "Shop"],
        contact: "Contact",
        heroTitle: "Coffee tastings for teams and groups",
        heroText: "Guided sessions at our roastery or at your office.",
        heroCta: "Request information",
        tiles: ["Guided tasting", "Barista course", "Office coffee"],
        adapted: "Same content, adapted for mobile",
      },
      flow: {
        label: "Example workflow",
        description:
          "Example workflow: a request arrives from the website form, the lead is recorded in the CRM, an appointment is scheduled in the calendar, a confirmation email is sent and the team is notified.",
        requestLabel: "Sample request",
        requestPerson: "Laura Méndez",
        requestDetail: "Tasting for a team of 12",
        statuses: ["New", "Received", "Recorded", "Booked", "Confirmed", "Team notified"],
        stages: [
          { title: "A request comes in", tool: "Website form", result: "Details received" },
          { title: "The lead is recorded", tool: "CRM", result: "Stage: new lead" },
          { title: "An appointment is booked", tool: "Calendar", result: "Thursday 10:00, 20-min call" },
          { title: "A confirmation is sent", tool: "Email", result: "Confirmation sent" },
          { title: "The team is notified", tool: "Team chat", result: "Assigned to Sales" },
        ],
      },
      ecommerce: {
        label: "Illustrative example",
        description:
          "Illustrative example: in a fictional Shopify store, the customer opens the Whole bean collection, picks a product and its size, adds it to the cart, pays and receives the order confirmation.",
        steps: ["Collection", "Product", "Cart", "Payment"],
        store: "Casa Tueste",
        collections: "Collections",
        collection: "Whole bean",
        products: [
          { name: "Sierra Blend", note: "Chocolate, medium body", price: "$12" },
          { name: "Chiapas Origin", note: "Citrus, light", price: "$14" },
          { name: "Decaf", note: "Caramel, smooth", price: "$13" },
        ],
        size: "Size",
        sizes: ["250 g", "1 kg"],
        grind: "Grind",
        grindValue: "French press",
        add: "Add to cart",
        added: "Added",
        cart: "Your cart",
        subtotal: "Subtotal",
        shipping: "Shipping calculated at checkout",
        checkout: "Checkout",
        processing: "Processing payment…",
        confirmed: "Order confirmed",
        confirmedDetail: "Your receipt is on its way by email.",
      },
      ai: {
        label: "Sample conversation",
        description:
          "Sample conversation: a customer asks whether there are appointments on Saturday for a tasting, the assistant offers two open times, the customer picks 10:00 and the assistant books the appointment and emails the confirmation.",
        assistant: "Casa Tueste assistant",
        status: "Online",
        messages: [
          { from: "user", text: "Do you have appointments on Saturday for a tasting?" },
          { from: "bot", text: "Yes! There's space at 10:00 and 12:30. Want me to book one?" },
          { from: "user", text: "10:00, please." },
          { from: "bot", text: "Done. I've emailed you the confirmation." },
        ],
        slots: ["10:00", "12:30"],
        booking: { title: "Appointment booked", detail: "Saturday · 10:00 · Guided tasting" },
        inputPlaceholder: "Type a message…",
      },
    },
    about: {
      eyebrow: "About",
      statement:
        "We’re a design and software studio for businesses that sell online or still coordinate orders, appointments and deliveries through messages.",
      title: "How we work",
      intro:
        "Walk us through an everyday task. Show us how an order comes in and where it gets stuck. Together we decide what to fix first.",
      steps: [
        { title: "We get to know your business", text: "We talk about your goals, your customers and the tasks that eat up your time today." },
        { title: "We define the solution and its scope", text: "We review the first release, estimated cost, milestones and exclusions with you." },
        { title: "We design the experience", text: "Structure, content and visual design, reviewed with you before development." },
        { title: "We build and connect", text: "We build the website, store or workflows and integrate them with your tools." },
        { title: "We launch and train you", text: "We test, publish and show you how to manage what you need." },
        { title: "Plan follow-up", text: "We identify questions and prioritize changes based on how your team uses the release." },
      ],
      supportNote: "Before launch, we agree on how to get help, how long support lasts and what it covers. Maintenance and new features are priced according to scope.",
    },
    contact: {
      title: "Let's talk about your project",
      intro: "Pick whichever channel you prefer. Tell us what you need and we'll suggest the next step.",
      pending: "Not configured",
      channels: {
        whatsapp: { title: "WhatsApp", text: "Message us directly", message: "Hi, I'm interested in digitizing my business." },
        booking: { title: "Book a call", text: "Pick a time that works for you" },
        email: { title: "Email", text: "Write to us at your own pace" },
      },
      form: {
        title: "Or leave us a message",
        name: "Name",
        email: "Email",
        company: "Company",
        optional: "optional",
        services: "What are you interested in?",
        message: "Message",
        messagePlaceholder: "Tell us about your business and what you'd like to achieve.",
        submit: "Send message",
        submitting: "Sending…",
        success: "Thanks! We got your message and will get back to you soon.",
        errors: {
          name: "Please enter your name.",
          email: "Enter a valid email, for example name@company.com.",
          message: "Tell us a bit more (at least 10 characters).",
          summary: "Please review the highlighted fields.",
        },
        failure: "We couldn't send your message. Try again or reach us through another channel.",
        notConfigured: "The form isn't connected yet. In the meantime, reach us by WhatsApp, call or email.",
      },
    },
    footer: {
      tagline: "Websites, stores and software that simplify daily operations.",
      servicesTitle: "Services",
      siteTitle: "Site",
      rights: "All rights reserved.",
    },
  },
};
