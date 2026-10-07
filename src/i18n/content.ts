export type Language = "es" | "en";

export type ServiceId = "web" | "integrations" | "ecommerce" | "chatbots";

export interface ServiceContent {
  id: ServiceId;
  title: string;
  headline: string;
  description: string;
  points: string[];
}

export interface ChatMessage {
  from: "user" | "bot";
  text: string;
}

export interface Content {
  meta: { title: string; description: string };
  skipLink: string;
  nav: { services: string; about: string; contact: string; label: string };
  languageToggle: { label: string; switchTo: string };
  hero: {
    lines: [string, string];
    subtitle: { muted: string; strong: string };
    primaryCta: string;
    secondaryCta: string;
    caption: string;
    video: { label: string; play: string; pause: string };
    servicesNav: string;
  };
  services: { eyebrow: string; title: string; intro: string; cta: string; items: ServiceContent[] };
  demo: {
    label: string;
    pause: string;
    play: string;
    ecommerce: {
      products: { name: string; price: string }[];
      add: string;
      cart: string;
      total: string;
      pay: string;
      processing: string;
      confirmed: string;
      confirmedDetail: string;
    };
    web: { mobile: string; desktop: string; published: string };
    chatbot: { assistant: string; online: string; messages: ChatMessage[]; inputPlaceholder: string };
    integrations: { center: string; nodes: string[]; event: string; result: string };
  };
  about: { eyebrow: string; statement: string; title: string; steps: { title: string; text: string }[] };
  contact: {
    eyebrow: string;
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
  footer: { tagline: string; placeholderNote: string; rights: string };
}

const servicesEs: ServiceContent[] = [
  {
    id: "web",
    title: "Diseño web",
    headline: "Un sitio que se siente como tu marca.",
    description:
      "Sitios a la medida que cuentan tu historia, cargan rápido, se ven perfectos en el celular y están pensados para que te contacten.",
    points: ["Diseño a la medida", "Optimizado para móviles", "SEO desde el inicio"],
  },
  {
    id: "integrations",
    title: "Integraciones",
    headline: "Tus herramientas, trabajando juntas.",
    description:
      "Conectamos Google Maps, correos automáticos, calendarios y formularios para que la información fluya sin trabajo manual.",
    points: ["Google Maps y Calendar", "Correos automáticos", "Menos tareas repetitivas"],
  },
  {
    id: "ecommerce",
    title: "E-commerce",
    headline: "Vende en línea desde el primer día.",
    description:
      "Tiendas rápidas y fáciles de administrar: catálogo, carrito y pagos listos para que tus clientes compren sin fricción.",
    points: ["Catálogo y carrito", "Pagos en línea", "Gestión de pedidos"],
  },
  {
    id: "chatbots",
    title: "Chatbots",
    headline: "Respuestas al instante, a cualquier hora.",
    description:
      "Asistentes con IA que responden preguntas frecuentes, califican prospectos y agendan citas por ti.",
    points: ["Respuestas al instante", "Calificación de prospectos", "Sitio web y mensajería"],
  },
];

const servicesEn: ServiceContent[] = [
  {
    id: "web",
    title: "Web design",
    headline: "A site that feels like your brand.",
    description:
      "Custom sites that tell your story, load fast, look great on mobile and are built to get you contacted.",
    points: ["Custom design", "Mobile-first", "SEO from the start"],
  },
  {
    id: "integrations",
    title: "Integrations",
    headline: "Your tools, working together.",
    description:
      "We connect Google Maps, automated emails, calendars and forms so information flows without manual work.",
    points: ["Google Maps & Calendar", "Automated emails", "Fewer repetitive tasks"],
  },
  {
    id: "ecommerce",
    title: "E-commerce",
    headline: "Sell online from day one.",
    description:
      "Fast stores that are easy to manage: catalog, cart and payments ready so your customers can buy without friction.",
    points: ["Catalog and cart", "Online payments", "Order management"],
  },
  {
    id: "chatbots",
    title: "Chatbots",
    headline: "Instant answers, at any hour.",
    description: "AI assistants that answer common questions, qualify leads and book appointments for you.",
    points: ["Instant answers", "Lead qualification", "Website and messaging"],
  },
];

export const content: Record<Language, Content> = {
  es: {
    meta: {
      title: "Lumen — Diseño web, e-commerce, integraciones y chatbots",
      description:
        "Tu visión, una experiencia extraordinaria. Diseño web, e-commerce, integraciones y chatbots con IA para negocios de cualquier tamaño.",
    },
    skipLink: "Saltar al contenido",
    nav: { services: "Servicios", about: "Nosotros", contact: "Contacto", label: "Principal" },
    languageToggle: { label: "Idioma", switchTo: "Switch to English" },
    hero: {
      lines: ["Tu visión.", "Una experiencia extraordinaria."],
      subtitle: { muted: "Diseño web, e-commerce, integraciones", strong: "y chatbots." },
      primaryCta: "Hablemos de tu proyecto",
      secondaryCta: "Explorar servicios",
      caption: "Tu próxima gran idea empieza aquí",
      video: {
        label:
          "Video: en un estudio oscuro, paneles de cristal flotan y se unen formando una interfaz con una tienda, un chat y un mapa conectados.",
        play: "Reproducir video",
        pause: "Pausar video",
      },
      servicesNav: "Servicios destacados",
    },
    services: {
      eyebrow: "Servicios",
      title: "Todo lo que tu negocio necesita para crecer en línea",
      intro: "Elige uno o combínalos. Cada servicio está pensado para conseguir más clientes o ahorrarte tiempo.",
      cta: "Quiero esto",
      items: servicesEs,
    },
    demo: {
      label: "Demo",
      pause: "Pausar animación",
      play: "Reanudar animación",
      ecommerce: {
        products: [
          { name: "Café de origen", price: "$240" },
          { name: "Taza cerámica", price: "$180" },
          { name: "Molino manual", price: "$650" },
        ],
        add: "Agregar",
        cart: "Carrito",
        total: "Total",
        pay: "Pagar",
        processing: "Procesando pago…",
        confirmed: "Pedido confirmado",
        confirmedDetail: "Te enviamos el recibo por correo.",
      },
      web: { mobile: "Móvil", desktop: "Escritorio", published: "Sitio publicado" },
      chatbot: {
        assistant: "Asistente",
        online: "En línea",
        messages: [
          { from: "user", text: "¿Tienen citas disponibles el sábado?" },
          { from: "bot", text: "¡Sí! Hay espacio a las 10:00 y a las 12:30. ¿Te reservo alguno?" },
          { from: "user", text: "A las 10, por favor." },
          { from: "bot", text: "Listo. Te envié la confirmación por correo." },
        ],
        inputPlaceholder: "Escribe un mensaje…",
      },
      integrations: {
        center: "Tu negocio",
        nodes: ["Mapas", "Correo", "Calendario", "Formularios"],
        event: "Nuevo contacto desde el formulario",
        result: "Correo de bienvenida enviado",
      },
    },
    about: {
      eyebrow: "Nosotros",
      statement:
        "Convertimos ideas en experiencias digitales que atraen clientes, responden por ti y conectan tus herramientas.",
      title: "Cómo trabajamos",
      steps: [
        { title: "Escuchamos", text: "Entendemos tu negocio, a tus clientes y qué tareas te quitan tiempo." },
        { title: "Diseñamos", text: "Proponemos la solución más simple que genere resultados medibles." },
        { title: "Construimos y lanzamos", text: "Desarrollamos, probamos y publicamos. Te acompañamos después del lanzamiento." },
      ],
    },
    contact: {
      eyebrow: "Contacto",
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
      tagline: "Tu visión. Una experiencia extraordinaria.",
      placeholderNote: "Nombre de marca provisional · Concepto",
      rights: "Todos los derechos reservados.",
    },
  },
  en: {
    meta: {
      title: "Lumen — Web design, e-commerce, integrations and chatbots",
      description:
        "Your vision, an extraordinary experience. Web design, e-commerce, integrations and AI chatbots for businesses of any size.",
    },
    skipLink: "Skip to content",
    nav: { services: "Services", about: "About", contact: "Contact", label: "Main" },
    languageToggle: { label: "Language", switchTo: "Cambiar a español" },
    hero: {
      lines: ["Your vision.", "An extraordinary experience."],
      subtitle: { muted: "Web design, e-commerce, integrations", strong: "and chatbots." },
      primaryCta: "Let's talk about your project",
      secondaryCta: "Explore services",
      caption: "Your next big idea starts here",
      video: {
        label:
          "Video: in a dark studio, glass panels float and come together into an interface with a store, a chat and a map connected.",
        play: "Play video",
        pause: "Pause video",
      },
      servicesNav: "Featured services",
    },
    services: {
      eyebrow: "Services",
      title: "Everything your business needs to grow online",
      intro: "Pick one or combine them. Every service is designed to win you customers or save you time.",
      cta: "I want this",
      items: servicesEn,
    },
    demo: {
      label: "Demo",
      pause: "Pause animation",
      play: "Resume animation",
      ecommerce: {
        products: [
          { name: "Single-origin coffee", price: "$12" },
          { name: "Ceramic mug", price: "$9" },
          { name: "Hand grinder", price: "$32" },
        ],
        add: "Add",
        cart: "Cart",
        total: "Total",
        pay: "Pay",
        processing: "Processing payment…",
        confirmed: "Order confirmed",
        confirmedDetail: "Your receipt is on its way by email.",
      },
      web: { mobile: "Mobile", desktop: "Desktop", published: "Site published" },
      chatbot: {
        assistant: "Assistant",
        online: "Online",
        messages: [
          { from: "user", text: "Do you have appointments on Saturday?" },
          { from: "bot", text: "Yes! There's space at 10:00 and 12:30. Want me to book one?" },
          { from: "user", text: "10:00, please." },
          { from: "bot", text: "Done. I've emailed you the confirmation." },
        ],
        inputPlaceholder: "Type a message…",
      },
      integrations: {
        center: "Your business",
        nodes: ["Maps", "Email", "Calendar", "Forms"],
        event: "New lead from the contact form",
        result: "Welcome email sent",
      },
    },
    about: {
      eyebrow: "About",
      statement:
        "We turn ideas into digital experiences that attract customers, answer for you and connect your tools.",
      title: "How we work",
      steps: [
        { title: "We listen", text: "We get to know your business, your customers and the tasks eating your time." },
        { title: "We design", text: "We propose the simplest solution that delivers measurable results." },
        { title: "We build and launch", text: "We develop, test and ship — and stay with you after launch." },
      ],
    },
    contact: {
      eyebrow: "Contact",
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
      tagline: "Your vision. An extraordinary experience.",
      placeholderNote: "Placeholder brand name · Concept",
      rights: "All rights reserved.",
    },
  },
};
