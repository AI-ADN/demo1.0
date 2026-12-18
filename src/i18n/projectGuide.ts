import type { Language, ServiceId } from "./content";

export const reasons = {
  es: {
    title: "¿Por qué trabajar con nosotros?",
    items: [
      ["Partimos de tu manera de trabajar", "Revisamos un caso contigo. Si tu calendario o tu tienda ya resuelve parte del problema, estudiamos cómo aprovecharlo."],
      ["Tú decides hasta dónde avanzar", "Podemos empezar por registrar pedidos y dejar los avisos automáticos para una segunda etapa. Cada entrega tiene un objetivo que puedes comprobar."],
      ["Sabes qué estás pagando", "Separamos el desarrollo de los pagos a terceros, como licencias o mensajería. Si pides un cambio, revisamos su impacto en el precio y la fecha antes de hacerlo."],
      ["Aprendes con tareas reales", "Practicamos contigo cómo cambiar un precio, revisar una reserva o consultar un pedido. Antes de lanzar, definimos a quién acudir si surgen dudas."],
    ],
  },
  en: {
    title: "Why work with us?",
    items: [
      ["We start with how you work", "Walk us through a real task. If your calendar or store already handles part of it, we look at ways to build on what works."],
      ["You choose how far to go", "Start with order tracking and add automatic updates later. Each release has a goal you can verify."],
      ["Know what you’re paying for", "We separate development from third-party fees such as licenses and messaging. We review how changes affect the price and timeline before proceeding."],
      ["Practice everyday tasks", "We walk you through updating a price, checking a booking or finding an order. Before launch we agree on where to turn for help."],
    ],
  },
};

export const estimates: Record<Language, Record<ServiceId, string>> = {
  es: {
    web: "El número de páginas, los textos y las funciones cambian el presupuesto. Una página con fotos listas requiere menos preparación que un catálogo con cotizador. Para estimar fechas, revisamos qué material tienes y quién aprobará el diseño.",
    integrations: "Registrar una solicitud en una hoja requiere menos trabajo que sincronizar dos sistemas en ambos sentidos. Revisamos las conexiones disponibles, los permisos y las excepciones antes de estimar horas y licencias.",
    ecommerce: "Revisamos cuántos productos y variantes tienes, si hay que migrar datos y qué pagos y envíos vas a ofrecer. El plan de Shopify y las aplicaciones se calculan aparte. La fecha depende también de las pruebas de compra.",
    ai: "Un asistente de preguntas frecuentes necesita respuestas revisadas. Si también agenda citas, hay que conectar el calendario y probar cambios y cancelaciones. Separamos el desarrollo del consumo estimado de mensajes y de IA.",
    software: "Podemos empezar con un módulo en una sucursal. Importar archivos, añadir permisos o conectar otras sedes cambia el costo y la fecha. Una muestra sin datos personales nos ayuda a estimar la primera entrega y separar las ampliaciones.",
  },
  en: {
    web: "Page count, copy and features affect the estimate. A single page with photos ready takes less preparation than a catalog with a quote calculator. We check available materials and who approves the design before setting dates.",
    integrations: "Logging a request in a spreadsheet takes less work than syncing two systems both ways. We check available connections, permissions and exceptions before estimating hours and license fees.",
    ecommerce: "We review product variants, data migration, payments and shipping. Shopify and app fees are separate. The schedule also accounts for checkout testing.",
    ai: "An FAQ assistant needs reviewed answers. Booking appointments adds calendar setup and tests for rescheduling and cancellations. We separate development from estimated messaging and AI usage costs.",
    software: "Start with one module at one location. Imports, permissions and additional locations affect cost and timing. A sample without personal data helps us estimate the first release and price extensions separately.",
  },
};

export const firstTests: Record<Language, Record<ServiceId, string>> = {
  es: {
    web: "Desde tu celular, elige un servicio y pide una cotización. Comprueba que tu equipo recibe los datos necesarios para responder sin pedirlos de nuevo.",
    integrations: "Envía una solicitud de prueba y sigue su recorrido. ¿Quedó registrada una sola vez? ¿La persona responsable sabe qué hacer y cuándo?",
    ecommerce: "Haz una compra de prueba desde el celular. Revisa el total con envío, la confirmación del pedido y el cambio de existencias.",
    ai: "Prueba una pregunta habitual y otra que el asistente no pueda resolver. Revisa la respuesta y cómo se transfiere el caso a una persona.",
    software: "Registra una venta de prueba y después una devolución. Comprueba que el inventario y el reporte de ventas coinciden al cerrar el día.",
  },
  en: {
    web: "Request a quote for a service from your phone. Check that your team gets the details they need to reply without asking twice.",
    integrations: "Follow a test request from start to finish. Was it logged just once? Does the person responsible know what to do and when?",
    ecommerce: "Place a test order from your phone. Check shipping, the final total, order confirmation and the stock update.",
    ai: "Try a common question and one the assistant cannot answer. Review the response and how the conversation passes to a person.",
    software: "Record a test sale and a return. Check the stock count against the sales report at closing time.",
  },
};
