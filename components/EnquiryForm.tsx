"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { divisionKeys, href, type Dictionary, type Locale } from "@/content";
import { FORM_ENDPOINT, site } from "@/content/site";

type Props = { locale: Locale; t: Dictionary["contact"]["form"]; divisions: Dictionary["divisions"] };
type Errors = Partial<Record<"name" | "email" | "phone" | "message" | "privacy", string>>;

const field = "mt-2 min-h-12 w-full rounded-[4px] border border-field bg-white px-3.5 py-2.5 text-base text-charcoal transition-colors hover:border-navy focus:border-navy aria-[invalid=true]:border-error";

export function EnquiryForm({ locale, t, divisions }: Props) {
  const router = useRouter();
  const [type, setType] = useState("general");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "failed" | "demo">("idle");
  const [mailto, setMailto] = useState("");

  // Links such as /contact/?division=fm preselect the enquiry type.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("division");
    if (wanted && ["fm", "re", "fb", "general"].includes(wanted)) setType(wanted);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.website) return; // honeypot: only bots fill this hidden field

    const found: Errors = {};
    if (!data.name.trim()) found.name = t.required;
    if (!data.email.trim()) found.email = t.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) found.email = t.badEmail;
    if (!data.phone.trim()) found.phone = t.required;
    else if (!/^\+?[\d٠-٩\s()-]{7,20}$/.test(data.phone.trim())) found.phone = t.badPhone;
    if (!data.message.trim()) found.message = t.required;
    if (!data.privacy) found.privacy = t.mustAgree;
    setErrors(found);

    const first = Object.keys(found)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    if (!FORM_ENDPOINT) {
      const subject = type === "general" ? t.general : divisions[type as keyof typeof divisions].name;
      const body = [data.message, "", data.name, data.company, data.email, data.phone].filter((v) => v !== undefined).join("\n");
      setMailto(`mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
      setStatus("demo");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, language: locale }),
      });
      if (!res.ok) throw new Error(String(res.status));
      router.push(href(locale, "thank-you"));
    } catch {
      setStatus("failed");
    }
  }

  if (status === "demo") {
    return (
      <div role="status" className="border border-line bg-white p-8">
        <h3 className="text-xl">{t.demoTitle}</h3>
        <p className="mt-3 text-muted">{t.demoBody}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={mailto} className="rounded-[4px] bg-navy px-6 py-3 text-sm font-medium text-white hover:bg-navy-deep">{t.demoEmail}</a>
          <button type="button" onClick={() => setStatus("idle")} className="cursor-pointer rounded-[4px] border border-navy/25 px-6 py-3 text-sm font-medium text-navy hover:border-navy">{t.demoAgain}</button>
        </div>
      </div>
    );
  }

  const input = (name: "name" | "company" | "email" | "phone", label: string, extra: { type?: string; autoComplete: string; ltr?: boolean }) => {
    const error = name === "company" ? undefined : errors[name];
    return (
      <div>
        <label htmlFor={name} className="text-sm font-medium text-navy">{label}</label>
        <input
          id={name}
          name={name}
          type={extra.type ?? "text"}
          autoComplete={extra.autoComplete}
          dir={extra.ltr ? "ltr" : undefined}
          required={name !== "company"}
          maxLength={120}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
          className={`${field} ${extra.ltr && locale === "ar" ? "text-right" : ""}`}
        />
        {error && <p id={`${name}-error`} className="mt-1 text-sm text-error">{error}</p>}
      </div>
    );
  };

  return (
    <form noValidate onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      {input("name", t.name, { autoComplete: "name" })}
      {input("company", t.company, { autoComplete: "organization" })}
      {input("email", t.email, { type: "email", autoComplete: "email", ltr: true })}
      {input("phone", t.phone, { type: "tel", autoComplete: "tel", ltr: true })}

      <div className="sm:col-span-2">
        <label htmlFor="type" className="text-sm font-medium text-navy">{t.type}</label>
        <select id="type" name="type" value={type} onChange={(e) => setType(e.target.value)} className={field}>
          {divisionKeys.map((k) => (
            <option key={k} value={k}>{divisions[k].name}</option>
          ))}
          <option value="general">{t.general}</option>
        </select>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="message" className="text-sm font-medium text-navy">{t.message}</label>
        <textarea id="message" name="message" rows={5} required maxLength={3000} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} className={field} />
        {errors.message && <p id="message-error" className="mt-1 text-sm text-error">{errors.message}</p>}
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="privacy" value="yes" required aria-invalid={!!errors.privacy} aria-describedby={errors.privacy ? "privacy-error" : undefined} className="mt-1 size-4 accent-navy" />
          <span>
            {t.privacyBefore}{" "}
            <Link href={href(locale, "privacy-policy")} className="font-medium text-navy underline decoration-gold underline-offset-4">{t.privacyLink}</Link>.
          </span>
        </label>
        {errors.privacy && <p id="privacy-error" className="mt-1 text-sm text-error">{errors.privacy}</p>}
      </div>

      <div className="sm:col-span-2">
        {status === "failed" && <p role="alert" className="mb-3 text-sm text-error">{t.failed}</p>}
        <button type="submit" disabled={status === "sending"} className="min-h-12 w-full cursor-pointer rounded-[4px] bg-navy px-10 py-3 font-medium text-white transition-[background-color,transform] duration-200 hover:bg-navy-deep active:scale-[0.98] disabled:opacity-60 sm:w-auto">
          {status === "sending" ? t.sending : t.submit}
        </button>
      </div>
    </form>
  );
}
