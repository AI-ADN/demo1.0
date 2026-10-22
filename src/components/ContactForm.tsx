import { useState, type FormEvent } from "react";
import { CircleNotch, CheckCircle, WarningCircle } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";
import type { ServiceId } from "../i18n/content";
import { ContactNotConfiguredError, submitContact } from "../services/contact";
import { track } from "../utils/analytics";

type Field = "name" | "email" | "message";
type Status = "idle" | "submitting" | "success" | "failure" | "notConfigured";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_MESSAGE_LENGTH = 10;

const inputClass =
  "mt-2 block w-full rounded-xl border bg-white/5 px-4 py-3 text-[16px] text-white placeholder:text-white/35 transition-colors focus:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-tone-300/70 focus-visible:outline-none";

export function ContactForm({ preselect }: { preselect?: ServiceId }) {
  const { t, lang } = useLanguage();
  const copy = t.contact.form;
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const validate = (data: FormData): Partial<Record<Field, string>> => {
    const next: Partial<Record<Field, string>> = {};
    if (!String(data.get("name") ?? "").trim()) next.name = copy.errors.name;
    if (!EMAIL_PATTERN.test(String(data.get("email") ?? "").trim())) next.email = copy.errors.email;
    if (String(data.get("message") ?? "").trim().length < MIN_MESSAGE_LENGTH) next.message = copy.errors.message;
    return next;
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (data.get("website")) return;

    const nextErrors = validate(data);
    setErrors(nextErrors);
    const firstInvalid = (Object.keys(nextErrors) as Field[])[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    try {
      await submitContact({
        name: String(data.get("name")).trim(),
        email: String(data.get("email")).trim(),
        company: String(data.get("company") ?? "").trim(),
        services: data.getAll("services").map(String),
        message: String(data.get("message")).trim(),
        language: lang,
      });
      setStatus("success");
      track("form_submitted", { form: "contact" });
      form.reset();
    } catch (error) {
      if (error instanceof ContactNotConfiguredError) {
        console.warn(error.message);
        setStatus("notConfigured");
      } else {
        console.error(error);
        setStatus("failure");
      }
      track("form_failed", { form: "contact" });
    }
  };

  const fieldProps = (field: Field) => ({
    id: `contact-${field}`,
    name: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
    className: `${inputClass} ${errors[field] ? "border-[#ff8f8f]" : "border-white/15"}`,
  });

  const errorText = (field: Field) =>
    errors[field] && (
      <p id={`contact-${field}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-[#ffb3b3]">
        <WarningCircle size={16} aria-hidden="true" />
        {errors[field]}
      </p>
    );

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-3xl border border-white/10 bg-white/5 p-8">
        <CheckCircle size={40} weight="fill" className="text-white" aria-hidden="true" />
        <p className="text-xl text-white">{copy.success}</p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
      <h3 className="text-2xl font-medium tracking-[-0.02em] text-white">{copy.title}</h3>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="text-sm text-white/75">
            {copy.name}
          </label>
          <input type="text" autoComplete="name" {...fieldProps("name")} />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor="contact-email" className="text-sm text-white/75">
            {copy.email}
          </label>
          <input type="email" autoComplete="email" inputMode="email" {...fieldProps("email")} />
          {errorText("email")}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-company" className="text-sm text-white/75">
          {copy.company} <span className="text-white/45">({copy.optional})</span>
        </label>
        <input
          id="contact-company"
          name="company"
          type="text"
          autoComplete="organization"
          className={`${inputClass} border-white/15`}
        />
      </div>

      <fieldset className="mt-5">
        <legend className="text-sm text-white/75">
          {copy.services} <span className="text-white/45">({copy.optional})</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {t.services.items.map((service) => (
            <label key={service.id} className="cursor-pointer">
              <input
                type="checkbox"
                name="services"
                value={service.id}
                defaultChecked={service.id === preselect}
                className="peer sr-only"
              />
              <span className="inline-flex min-h-10 items-center rounded-full border border-white/15 px-4 text-sm text-white/75 transition-colors peer-checked:border-tone-300 peer-checked:bg-tone-300 peer-checked:text-ink-950 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-tone-300 hover:border-white/35">
                {service.short}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5">
        <label htmlFor="contact-message" className="text-sm text-white/75">
          {copy.message}
        </label>
        <textarea rows={4} placeholder={copy.messagePlaceholder} {...fieldProps("message")} />
        {errorText("message")}
      </div>

      <div aria-hidden="true" className="hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div aria-live="polite">
        {Object.keys(errors).length > 0 && <p className="mt-5 text-sm text-[#ffb3b3]">{copy.errors.summary}</p>}
        {(status === "failure" || status === "notConfigured") && (
          <p className="mt-5 flex items-start gap-2 rounded-xl bg-white/5 p-4 text-sm leading-relaxed text-white/80">
            <WarningCircle size={18} className="mt-0.5 shrink-0 text-tone-300" aria-hidden="true" />
            {status === "failure" ? copy.failure : copy.notConfigured}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-7 font-medium text-ink-950 transition-colors hover:bg-tone-100 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {status === "submitting" && <CircleNotch size={18} className="animate-spin" aria-hidden="true" />}
        {status === "submitting" ? copy.submitting : copy.submit}
      </button>
    </form>
  );
}
