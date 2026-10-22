import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { LanguageProvider, useLanguage } from "./i18n/LanguageContext";
import { servicePages } from "./i18n/servicePages";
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
  useRouteScroll(pathname);

  const meta = route.kind === "service" ? servicePages[lang][route.id].meta : route.kind === "notFound" ? t.notFound.meta : t.meta;

  useEffect(() => {
    setMeta(meta);
  }, [meta]);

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
