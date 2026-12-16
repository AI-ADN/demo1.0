import { renderToString } from "react-dom/server";
import App from "./App";
import { InitialPath } from "./router";
import { matchRoute, SERVICE_PATHS } from "./config/routes";
import { pageSeo } from "./config/seo";
import type { Language } from "./i18n/content";

export const paths = ["/", ...Object.values(SERVICE_PATHS)];
export function render(path: string, lang: Language, origin: string) {
  const route = matchRoute(path);
  const seo = pageSeo(route, lang, origin);
  const body = renderToString(<InitialPath.Provider value={path}><App /></InitialPath.Provider>);
  return { seo, body };
}
