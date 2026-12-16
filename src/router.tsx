import { directoryPath, isEnglish } from "./config/routes";
import { createContext, useContext, useLayoutEffect, useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from "react";

type Pending = { type: "push"; hash: string } | { type: "pop"; scrollY: number; hash: string };

const listeners = new Set<() => void>();
let pending: Pending | null = null;

function emit() {
  listeners.forEach((listener) => listener());
}

function onPopState(event: PopStateEvent) {
  const state = event.state as { scrollY?: number } | null;
  pending = { type: "pop", scrollY: state?.scrollY ?? 0, hash: location.hash };
  emit();
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("popstate", onPopState);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("popstate", onPopState);
  };
}

export const InitialPath = createContext("/");

export function usePathname(): string {
  const initial = useContext(InitialPath);
  return useSyncExternalStore(subscribe, () => location.pathname, () => initial);
}

export function replaceLanguagePath(path: string) {
  history.replaceState(history.state, "", path + location.search + location.hash);
  emit();
}

export function navigate(href: string) {
  const url = new URL(href, location.href);
  history.replaceState({ ...(history.state ?? {}), scrollY: window.scrollY }, "");
  history.pushState({ scrollY: 0 }, "", `${url.pathname}${url.search}${url.hash}`);
  pending = { type: "push", hash: url.hash };
  emit();
}

function scrollToHash(hash: string): boolean {
  if (!hash) return false;
  const target = document.getElementById(decodeURIComponent(hash.slice(1)));
  if (!target) return false;
  target.scrollIntoView({ behavior: "instant", block: "start" });
  return true;
}

/**
 * Applies scroll and focus after a client-side route change: top of the page (or the hash target) on push,
 * the remembered position on back/forward. Must run in the component that renders the route.
 */
export function useRouteScroll(pathname: string) {
  useLayoutEffect(() => {
    history.scrollRestoration = "manual";
  }, []);

  useLayoutEffect(() => {
    const change = pending;
    pending = null;
    if (!change) return;

    if (change.type === "pop") {
      window.scrollTo({ top: change.scrollY, behavior: "instant" });
      return;
    }
    if (!scrollToHash(change.hash)) window.scrollTo({ top: 0, behavior: "instant" });
    document.getElementById("main")?.focus({ preventScroll: true });
  }, [pathname]);
}

function isModified(event: MouseEvent) {
  return event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
}

/** Plain, crawlable anchor that switches routes without a full reload. */
export function Link({ href, onClick, target, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const pathname = usePathname();
  if (href.startsWith("/") && !href.startsWith("//")) {
    if (!href.includes("#") && !href.includes("?")) href = directoryPath(href);
    if (isEnglish(pathname)) href = "/en" + href;
  }
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || isModified(event) || (target && target !== "_self")) return;

    const url = new URL(href, location.href);
    if (url.origin !== location.origin || document.querySelector('meta[name="robots"][content="noindex"]')) return;

    if (url.pathname === location.pathname) {
      if (url.hash) return;
      event.preventDefault();
      window.scrollTo({ top: 0 });
      return;
    }

    event.preventDefault();
    navigate(href);
  };

  return <a href={href} target={target} onClick={handleClick} {...rest} />;
}
