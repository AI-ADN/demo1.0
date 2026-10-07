import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { business } from "../config/business";
import { track } from "../utils/analytics";
import { Logo } from "./Logo";
import { LanguageToggle } from "./LanguageToggle";

const SCROLLED_AT_PX = 24;

export function Header() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > SCROLLED_AT_PX));

  const links = [
    { href: "#servicios", label: t.nav.services },
    { href: "#nosotros", label: t.nav.about },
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
        className={`pointer-events-none absolute inset-0 bg-gradient-to-b from-ink-950/90 to-transparent transition-opacity duration-500 ${scrolled ? "opacity-100" : "opacity-0"}`}
      />
      <div className="relative mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <a href="#top" className="inline-flex min-h-11 items-center gap-3 text-white" aria-label={business.name}>
          <Logo animate />
        </a>

        <div className="flex items-center gap-1 sm:gap-3">
          <LanguageToggle />
          <nav aria-label={t.nav.label} className="glass flex items-center gap-0.5 rounded-full p-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hidden min-h-9 items-center rounded-full px-4 text-[13px] text-white/75 transition-colors hover:bg-white/10 hover:text-white sm:inline-flex"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => track("contact_click", { location: "header" })}
              className="inline-flex min-h-9 items-center rounded-full bg-gradient-to-b from-white/90 to-white/65 px-4 text-[13px] font-medium text-ink-950 shadow-[inset_0_1px_0_rgb(255_255_255/0.9)] transition-[filter] hover:brightness-110"
            >
              {t.nav.contact}
            </a>
          </nav>
        </div>
      </div>
    </motion.header>
  );
}
