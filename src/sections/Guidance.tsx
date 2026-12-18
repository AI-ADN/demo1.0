import { ArrowDownRight, Plus } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";
import { serviceAnchor } from "../config/serviceIcons";
import type { ServiceId } from "../i18n/content";

const goals: [ServiceId, string, string][] = [
  ["web", "Quiero que me pidan cotizaciones en mi web", "Get quote requests online"],
  ["ecommerce", "Quiero vender por internet", "Start selling online"],
  ["ai", "Contesto las mismas preguntas cada día", "Answer recurring questions"],
  ["integrations", "Se me pasan citas y seguimientos", "Keep track of appointments"],
  ["software", "Necesito controlar mis existencias", "Track stock levels"],
  ["integrations", "Copio datos entre aplicaciones", "Stop copying data between apps"],
  ["software", "Hago reportes a mano", "Automate manual reports"],
  ["software", "Quiero desarrollar una idea propia", "Build a custom application"],
];

export function Goals() {
  const { lang } = useLanguage();
  return (
    <ul className="mt-6 grid gap-x-12 sm:mt-10 border-t border-white/15 md:grid-cols-2">
      {goals.map(([id, es, en]) => (
        <li key={es} className="border-b border-white/15">
          <a href={`#${serviceAnchor(id)}`} className="group flex min-h-12 items-center justify-between gap-4 py-3 sm:min-h-16 text-white/80 hover:text-white sm:text-lg">
            {lang === "es" ? es : en}
            <ArrowDownRight aria-hidden className="shrink-0 text-white/50 group-hover:text-white" />
          </a>
        </li>
      ))}
    </ul>
  );
}

const questions = {
  es: [
    ["¿Cuánto cuesta y cuánto tarda un proyecto?", "Muéstranos un ejemplo, las herramientas que usas y la fecha que tienes en mente. Con eso definimos una primera entrega, estimamos su costo y acordamos fechas para revisar, probar y lanzar. Si tienes un presupuesto límite, priorizamos lo esencial y separamos lo que puede esperar."],
    ["¿Pueden mejorar mi página o tienda actual?", "Sí. Revisamos dónde se detienen tus visitantes y qué permite tu plataforma. Podemos empezar por una mejora concreta, como simplificar el pago o añadir un cotizador."],
    ["¿Puedo administrar mi tienda sin programar?", "Sí. En Shopify puedes actualizar productos, precios y pedidos desde el panel. Te enseñamos las tareas de tu día a día."],
    ["¿Qué puedo automatizar con WhatsApp?", "Un asistente puede contestar dudas, recoger datos y consultar horarios. Para confirmar citas o pedidos revisamos los permisos de tu cuenta y las conexiones disponibles con tus sistemas."],
    ["¿Cómo deciden cuándo usar IA?", "Para descontar inventario usamos reglas exactas. Para interpretar un mensaje abierto podemos usar IA y derivar a una persona los casos que requieran criterio."],
    ["¿Cómo se acuerdan los accesos y la propiedad del código?", "Antes de empezar, conviene definir por escrito qué archivos y accesos se entregan, quién administra los datos y qué licencias externas requiere el proyecto."],
    ["¿Puedo empezar con algo pequeño y ampliarlo después?", "Sí. Podemos comenzar con un proceso y añadir funciones por etapas. El mantenimiento y el soporte se acuerdan según el proyecto."],
    ["¿Y si mi idea no aparece en los servicios?", "Cuéntanos cómo haces la tarea hoy y qué resultado buscas. Podemos evaluar una integración, una herramienta existente o un desarrollo a medida."],
  ],
  en: [
    ["How much does a project cost and how long does it take?", "Share a sample task, your tools and your target date. We scope and price the first release, then agree on dates for review, testing and launch. If you have a budget limit, we prioritize the essentials and separate optional work."],
    ["Can you improve my current site or store?", "Yes. We review where visitors drop off and what your platform supports. We can start with one change such as a simpler checkout or a quote calculator."],
    ["Can I run my store without coding?", "Yes. Shopify lets you update products, prices and orders from the admin panel. We walk you through everyday tasks."],
    ["What can I automate on WhatsApp?", "An assistant can answer questions, collect details and check availability. For bookings or orders, we review account permissions and available integrations."],
    ["How do you decide when to use AI?", "Stock deductions follow precise rules. AI can interpret open-ended messages and pass decisions that need judgment to a person."],
    ["How do we agree on access and code ownership?", "Before starting, it helps to document the files and access included, who manages data and which third-party licenses are required."],
    ["Can I start small and expand later?", "Yes. We can start with a single workflow and add features in stages. Maintenance and support depend on the project agreement."],
    ["What if my idea isn’t listed?", "Tell us how you handle the task now and what outcome you want. We can assess an integration, an existing tool or custom development."],
  ],
};

const layout = "mx-auto grid max-w-[1240px] gap-8 border-t border-white/10 py-16 lg:grid-cols-[2fr_3fr] lg:gap-20";
const heading = "text-4xl font-medium tracking-tight sm:text-5xl";

export function FAQ() {
  const { lang } = useLanguage();
  return (
    <section id="preguntas" className="px-5 sm:px-8">
      <div className={layout}>
        <h2 className={heading}>{lang === "es" ? "Preguntas frecuentes" : "Frequently asked questions"}</h2>
        <div>
          {questions[lang].map(([q, a]) => (
            <details key={q} className="group border-b border-white/15">
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-lg">{q}<Plus aria-hidden className="shrink-0 motion-safe:transition-transform group-open:rotate-45" /></summary>
              <p className="pb-6 leading-relaxed text-white/75">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
