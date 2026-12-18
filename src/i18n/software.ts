import type { ServicePageContent } from "./servicePages";

export const softwareEs: ServicePageContent = {
  meta: {
    title: "Desarrollo de software a medida para empresas | Lumen",
    description: "Desarrollamos sistemas de inventario, portales de clientes y paneles de ventas conectados con las herramientas de tu empresa.",
  },
  h1: "Software a medida para tu operación",
  lead: "Cuéntanos qué quieres lograr o qué te frena hoy. Exploramos soluciones contigo y te mostramos avances para que puedas probar el software antes de la entrega.",
  needs: ["Cada sucursal lleva su propia hoja de cálculo.", "Los clientes te llaman para saber dónde va su pedido.", "Preparar el reporte semanal te toma horas.", "Tu sistema actual no contempla una regla de tu negocio."],
  scope: {
    initial: ["Un proceso prioritario y sus reglas.", "Pantallas de captura y consulta.", "Acceso por tipo de usuario.", "Pruebas con escenarios de tu operación."],
    extensions: ["Sincronización entre sucursales.", "Integración con tu tienda o sistema administrativo.", "Portal de autoservicio y reportes programados."],
    note: "Acordamos el alcance de la primera versión y cotizamos las ampliaciones por separado.",
  },
  feature: {
    kind: "beforeAfter", title: "¿Qué pasa al vender una bolsa de café?", intro: "Así podría trabajar el equipo de Casa Tueste al conectar la caja con el almacén.",
    before: { title: "Con archivos separados", items: ["Caja registra la venta.", "Al cierre, alguien descuenta las bolsas en una hoja.", "Compras descubre el faltante al revisar la bodega."] },
    after: { title: "Con inventario compartido", items: ["El cobro confirmado descuenta una bolsa.", "Todas las sucursales ven el saldo actualizado.", "Al bajar de cinco bolsas, compras recibe un aviso y decide cuánto pedir."] },
  },
  examples: [
    { title: "Taller de reparación", text: "Al recibir un equipo, abres una orden con fotos y presupuesto. El cliente aprueba la reparación y consulta cuándo puede recogerlo." },
    { title: "Tienda con dos sucursales", text: "Antes de comprar más mercancía, revisas qué unidades están disponibles en la otra sucursal y registras el traspaso." },
    { title: "Distribuidora con ventas a crédito", text: "Cada abono actualiza el saldo de la factura. Al cerrar el día, ves a quién cobrar, cuánto debe y cuándo vence el pago." },
  ],
  process: [
    { title: "Observamos", text: "Recorremos un pedido real contigo, incluidas cancelaciones y devoluciones." },
    { title: "Prototipamos", text: "Tu equipo prueba las pantallas antes de desarrollar el sistema." },
    { title: "Implementamos", text: "Configuramos permisos, conectamos los datos y verificamos las reglas." },
    { title: "Lanzamos", text: "Probamos con los usuarios y les enseñamos a operar el sistema." },
  ],
  deliverables: ["Aplicación web con los módulos acordados.", "Perfiles de acceso configurados.", "Guía de uso y capacitación."],
  faq: [
    { q: "¿Podemos conservar nuestros datos de Excel?", a: "Revisamos una muestra para identificar duplicados, formatos y campos necesarios antes de definir la migración." },
    { q: "¿Necesito reemplazar mi sistema actual?", a: "Primero revisamos sus opciones de integración. Si permite consultar y actualizar datos, podemos ampliar solo la parte que falta." },
    { q: "¿Puedo empezar con una sucursal?", a: "Sí. Podemos validar el proceso en una sucursal y planear la expansión a partir de lo aprendido." },
  ],
  contactIntro: "Cuéntanos qué tarea requiere más pasos y qué herramientas utilizas hoy.",
};

export const softwareEn: ServicePageContent = {
  meta: {
    title: "Custom business software development | Lumen",
    description: "We build inventory systems, customer portals and sales dashboards connected to your existing business tools.",
  },
  h1: "Custom software for your operations",
  lead: "Tell us what you want to achieve or what’s getting in the way. We explore options together and share progress so you can try the software before delivery.",
  needs: ["Each location keeps its own spreadsheet.", "Customers call to check order status.", "Weekly reporting takes hours.", "Your current system misses a key business rule."],
  scope: {
    initial: ["One priority workflow and its rules.", "Data entry and search screens.", "Role-based access.", "Tests based on everyday scenarios."],
    extensions: ["Multi-location sync.", "Online store or accounting integrations.", "Self-service portal and scheduled reports."],
    note: "We agree on the first release and quote extensions separately.",
  },
  feature: {
    kind: "beforeAfter", title: "What happens when you sell a bag of coffee?", intro: "Here’s how Casa Tueste could connect checkout and stock management.",
    before: { title: "Separate files", items: ["The cashier records the sale.", "At closing time, someone updates a spreadsheet.", "Purchasing spots the shortage during a stock check."] },
    after: { title: "Shared inventory", items: ["Payment confirmation deducts a bag.", "Each location sees the new balance.", "Below five bags, purchasing gets an alert and decides how much to order."] },
  },
  examples: [
    { title: "Repair shop", text: "Open a work order with photos and a quote. Customers approve the repair and check when their device is ready for pickup." },
    { title: "Two-location store", text: "Check available units at the other store and record a transfer before placing a new supplier order." },
    { title: "Wholesale distributor", text: "Each payment updates the invoice balance. At closing time, see who owes what and when payment is due." },
  ],
  process: [
    { title: "Observe", text: "We follow a real order with you, including cancellations and returns." },
    { title: "Prototype", text: "Your team tries the screens before development." },
    { title: "Build", text: "We set permissions, connect data and test the rules." },
    { title: "Launch", text: "We test with users and train your team." },
  ],
  deliverables: ["Web app with the agreed modules.", "Configured access roles.", "User guide and training."],
  faq: [
    { q: "Can we keep our Excel data?", a: "We review a sample for duplicates, formatting and required fields before planning migration." },
    { q: "Do we need to replace our system?", a: "We check the available integrations first. If your system supports data access and updates, we can focus on the missing functionality." },
    { q: "Can we start at one location?", a: "Yes. We can validate the workflow at a single location and use the findings to plan expansion." },
  ],
  contactIntro: "Tell us which task takes the most steps and what tools you use today.",
};
