import type { ReactNode } from "react";
import type { ServiceId } from "../i18n/content";
import { motion } from "motion/react";
import { ArrowUpRight, CalendarBlank, EnvelopeSimple, WhatsappLogo } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";
import { business, whatsappLink } from "../config/business";
import { BlurText } from "../components/BlurText";
import { ContactForm } from "../components/ContactForm";
import { track, type AnalyticsEvent } from "../utils/analytics";

const EASE = [0.22, 1, 0.36, 1] as const;

interface ChannelProps {
  icon: ReactNode;
  title: string;
  text: string;
  href: string | null;
  event: AnalyticsEvent;
  pendingLabel: string;
}

function Channel({ icon, title, text, href, event, pendingLabel }: ChannelProps) {
  const body = (
    <>
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-lg font-medium text-white">{title}</span>
        <span className="block text-sm text-white/65">{href ? text : pendingLabel}</span>
      </span>
      {href && (
        <ArrowUpRight
          size={20}
          aria-hidden="true"
          className="text-white/50 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
        />
      )}
    </>
  );

  const className = "group flex items-center gap-4 rounded-2xl border border-white/10 p-4 transition-colors sm:p-5";

  if (!href) {
    return <div className={`${className} border-dashed`}>{body}</div>;
  }

  const external = href.startsWith("http");
  return (
    <a
      href={href}
      onClick={() => track(event, { location: "contact" })}
      className={`${className} hover:border-white/30 hover:bg-white/[0.04]`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {body}
    </a>
  );
}

export function Contact({ service, intro }: { service?: ServiceId; intro?: string }) {
  const { t } = useLanguage();
  const copy = t.contact;
  const { email, bookingUrl } = business.contact;

  return (
    <section id="contacto" aria-labelledby="contact-title" className="relative overflow-hidden px-5 pt-24 pb-24 sm:px-8 sm:pt-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-full w-[140%] -translate-x-1/2 bg-[radial-gradient(ellipse_38%_55%_at_50%_12%,rgb(255_255_255/0.13),transparent_75%)] [mask-image:linear-gradient(to_bottom,transparent,black_25%)]"
      />
      <div className="relative mx-auto max-w-[1240px]">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="contact-title" className="text-[clamp(2.4rem,6vw,4.8rem)] leading-[1.02] font-medium tracking-[-0.04em] text-white">
            <BlurText text={copy.title} />
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-white/70">{intro ?? copy.intro}</p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <motion.div
            className="flex flex-col gap-3"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <Channel
              icon={<WhatsappLogo size={22} aria-hidden="true" />}
              title={copy.channels.whatsapp.title}
              text={copy.channels.whatsapp.text}
              href={whatsappLink(copy.channels.whatsapp.message)}
              event="whatsapp_click"
              pendingLabel={copy.pending}
            />
            <Channel
              icon={<CalendarBlank size={22} aria-hidden="true" />}
              title={copy.channels.booking.title}
              text={copy.channels.booking.text}
              href={bookingUrl || null}
              event="booking_click"
              pendingLabel={copy.pending}
            />
            <Channel
              icon={<EnvelopeSimple size={22} aria-hidden="true" />}
              title={copy.channels.email.title}
              text={email || copy.channels.email.text}
              href={email ? `mailto:${email}` : null}
              event="email_click"
              pendingLabel={copy.pending}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.1, duration: 0.8, ease: EASE }}
          >
            <ContactForm preselect={service} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
