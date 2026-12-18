import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { List, X } from "@phosphor-icons/react";
import { useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { business } from "../config/business";
import { contactHref, matchRoute } from "../config/routes";
import { track } from "../utils/analytics";
import { Link, usePathname } from "../router";
import { Logo } from "./Logo";
import { LanguageToggle } from "./LanguageToggle";

const SCROLLED_AT_PX = 24;

export function Header() {
  const { t, lang } = useLanguage();
  const menu = useRef<HTMLDetailsElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const contact = contactHref(matchRoute(usePathname()));

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > SCROLLED_AT_PX));

  const links = [
    { href: "/#servicios", label: t.nav.services },
    { href: "/#nosotros", label: t.nav.about },
  ];

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50"
      initial={reduceMotion ? false : { opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 border-b border-white/[0.06] bg-ink-950/80 backdrop-blur-md transition-opacity duration-300 ${scrolled ? "opacity-100" : "opacity-0"}`}
      />
      <div className="relative mx-auto flex h-[4.5rem] max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <Link href="/" className="inline-flex min-h-11 items-center gap-3 text-white" aria-label={`${business.name}, ${t.nav.home}`}>
          <Logo animate />
        </Link>

        <div className="flex items-center gap-1 sm:gap-3">
          <LanguageToggle />
          <nav aria-label={t.nav.label} className="glass flex items-center gap-0.5 rounded-full p-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hidden min-h-9 items-center rounded-full px-4 text-[13px] text-white/80 transition-colors hover:bg-white/10 hover:text-white sm:inline-flex"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={contact}
              onClick={() => track("contact_click", { location: "header" })}
              className="inline-flex min-h-9 items-center rounded-full bg-gradient-to-b from-white/90 to-white/65 px-4 text-[13px] font-medium text-ink-950 shadow-[inset_0_1px_0_rgb(255_255_255/0.9)] transition-[filter] hover:brightness-110"
            >
              {t.nav.contact}
            </Link>
          </nav>
          <details
            ref={menu}
            className="group relative sm:hidden"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.currentTarget.open = false;
                event.currentTarget.querySelector("summary")?.focus();
              }
            }}
          >
            <summary aria-label={lang === "es" ? "Menú" : "Menu"} className="flex size-11 cursor-pointer list-none items-center justify-center rounded-full border border-white/20 bg-ink-900 [&::-webkit-details-marker]:hidden">
              <List size={21} className="group-open:hidden" aria-hidden />
              <X size={21} className="hidden group-open:block" aria-hidden />
            </summary>
            <nav aria-label={t.nav.label} className="absolute right-0 top-full mt-2 max-h-[70svh] w-[min(17rem,85vw)] overflow-auto rounded-2xl border border-white/15 bg-ink-900 p-2 shadow-2xl">
              {[{ href: "/", label: t.nav.home }, ...links,
                { href: "/#proceso", label: t.about.title },
                { href: "/#preguntas", label: lang === "es" ? "Preguntas frecuentes" : "FAQs" },
              ].map(link => (
                <Link key={link.href} href={link.href} onClick={() => { if (menu.current) menu.current.open = false; }}
                  className="block rounded-xl px-4 py-3 text-white/90 hover:bg-white/10">
                  {link.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </motion.header>
  );
}
