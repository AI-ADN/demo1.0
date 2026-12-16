import type { ServiceId } from "../i18n/content";

export const SERVICE_ORDER: ServiceId[] = ["web", "integrations", "ecommerce", "ai", "software"];

/** English URLs use the same service slugs under /en. */
export const SERVICE_PATHS: Record<ServiceId, string> = {
  web: "/diseno-web",
  integrations: "/automatizacion",
  ecommerce: "/ecommerce",
  software: "/software-a-medida",
  ai: "/inteligencia-artificial",
};

export type Route = { kind: "home" } | { kind: "service"; id: ServiceId } | { kind: "notFound" };

/** Home and service pages end with the contact section; anything else links to the home one. */
export function contactHref(route: Route): string {
  return route.kind === "notFound" ? "/#contacto" : "#contacto";
}

export function matchRoute(pathname: string): Route {
  const path = localPath(pathname).replace(/\/+$/, "") || "/";
  if (path === "/" || path === "/index.html") return { kind: "home" };
  const id = SERVICE_ORDER.find((service) => SERVICE_PATHS[service] === path);
  return id ? { kind: "service", id } : { kind: "notFound" };
}

export function isEnglish(path: string) {
  return /^\/en(?:\/|$)/.test(path);
}

export function directoryPath(path: string) {
  return path.endsWith("/") ? path : path + "/";
}

export function localPath(path: string) {
  return path.replace(/^\/en(?=\/|$)/, "") || "/";
}
