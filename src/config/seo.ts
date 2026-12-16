import { content, type Language } from "../i18n/content";
import { servicePages } from "../i18n/servicePages";
import { directoryPath, SERVICE_PATHS, type Route } from "./routes";

export function pageSeo(route: Route, lang: Language, origin: string) {
  const t = content[lang];
  const service = route.kind === "service";
  const meta = service ? servicePages[lang][route.id].meta : route.kind === "home" ? t.meta : t.notFound.meta;
  const path = service ? directoryPath(SERVICE_PATHS[route.id]) : "/";
  const alternates = { es: origin + path, en: origin + "/en" + path };
  const url = alternates[lang];
  const schema = {
    "@context": "https://schema.org",
    "@type": service ? "Service" : "WebSite",
    name: service ? t.services.items.find(item => item.id === route.id)?.name : meta.title,
    description: meta.description,
    url,
    ...(service ? {} : { inLanguage: lang }),
  };
  return { ...meta, url, alternates, schema };
}
