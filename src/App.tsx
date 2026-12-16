import { useMediaQuery } from "./hooks/useMediaQuery";
import Lenis from "lenis";
import { FAQ } from "./sections/Guidance";
import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { LanguageProvider, useLanguage } from "./i18n/LanguageContext";
import { pageSeo } from "./config/seo";
import type { MetaContent } from "./i18n/content";
import { matchRoute, type Route } from "./config/routes";
import { usePathname, useRouteScroll } from "./router";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Hero } from "./sections/Hero";
import { Services } from "./sections/Services";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { ServicePage } from "./pages/ServicePage";
import { NotFoundPage } from "./pages/NotFoundPage";

function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <FAQ />
      <Contact />
    </>
  );
}

function setMeta(meta: MetaContent) {
  document.title = meta.title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", meta.title);
  document.querySelector('meta[property="og:description"]')?.setAttribute("content", meta.description);
}

function Page() {
  const { lang, t } = useLanguage();
  const pathname = usePathname();
  const route: Route = matchRoute(pathname);
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  useEffect(() => {
    if (reduceMotion) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.11, stopInertiaOnNavigate: true });
    return () => lenis.destroy();
  }, [pathname, reduceMotion]);

  useRouteScroll(pathname);

  useEffect(() => {
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const origin = canonical ? new URL(canonical.href).origin : location.origin;
    const seo = pageSeo(matchRoute(pathname), lang, origin);
    setMeta(seo);
    document.querySelector('meta[property="og:locale"]')?.setAttribute("content", lang === "es" ? "es_MX" : "en_US");
    document.querySelector('meta[property="og:locale:alternate"]')?.setAttribute("content", lang === "es" ? "en_US" : "es_MX");
    document.querySelector('meta[property="og:image"]')?.setAttribute("content", origin + "/share-" + lang + ".png");
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", seo.url);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", seo.url);
    for (const [locale, url] of Object.entries(seo.alternates)) {
      document.querySelector(`link[hreflang="${locale}"]`)?.setAttribute("href", url);
    }
    const schema = document.querySelector('script[type="application/ld+json"]');
    if (schema) schema.textContent = JSON.stringify(seo.schema);
  }, [lang, pathname]);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-white px-4 py-2 text-ink-950 focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        {t.skipLink}
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {route.kind === "home" && <HomePage />}
        {route.kind === "service" && <ServicePage key={route.id} id={route.id} />}
        {route.kind === "notFound" && <NotFoundPage />}
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <Page />
      </LanguageProvider>
    </MotionConfig>
  );
}
