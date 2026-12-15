"use client";

import Image from "next/image";
import { useState } from "react";
import Icon from "./Icon";
import type { Dict } from "@/content";

type Field = "name" | "email" | "phone" | "message" | "consent";

export default function Enquiry({
  dict,
  preset = "general",
  image = "/images/city.jpg",
}: {
  dict: Dict;
  preset?: string;
  image?: string;
}) {
  const e = dict.enquiry;
  const f = e.form;
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [type, setType] = useState(preset);
  const [subtype, setSubtype] = useState("");
  const subs = f.subtypes[type];

  function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const data = new FormData(ev.currentTarget);
    if (data.get("website")) return; // spam trap
    const next: Partial<Record<Field, string>> = {};
    for (const key of ["name", "email", "phone", "message"] as const) {
      if (!String(data.get(key) ?? "").trim()) next[key] = f.required;
    }
    const email = String(data.get("email") ?? "");
    if (!next.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = f.invalidEmail;
    if (!data.get("consent")) next.consent = f.consentRequired;
    setErrors(next);
    if (Object.keys(next).length) {
      ev.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }
    setStatus("sending");
    setTimeout(() => setStatus("done"), 700);
  }

  const label = "mb-1.5 block text-xs text-muted";
  const field = (icon: string, invalid: boolean) =>
    `flex items-center gap-3 rounded-full border bg-white px-4 transition focus-within:border-ink/40 ${
      invalid ? "border-red-400" : "border-ink/15"
    }`;
  const input = "w-full bg-transparent py-3 text-sm text-ink outline-none placeholder:text-muted/60";
  const err = (k: Field) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 ps-4 text-xs font-medium text-red-600">
        {errors[k]}
      </p>
    ) : null;

  const contacts = [
    { label: e.phoneLabel, value: e.phone, href: e.phoneHref, ltr: true },
    { label: e.whatsappLabel, value: e.whatsapp, href: e.whatsappHref, ltr: true },
    { label: e.emailLabel, value: e.email, href: `mailto:${e.email}` },
  ];

  return (
    <section id="contact" className="scroll-mt-6 px-2 py-20 md:px-3 md:py-28">
      <div className="relative isolate overflow-hidden rounded-[var(--radius-panel)] bg-navy">
        <Image src={image} alt="" fill sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-navy/65 lg:bg-transparent lg:bg-gradient-to-r lg:from-navy/85 lg:via-navy/30 lg:to-transparent rtl:lg:bg-gradient-to-l" />

        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-10 md:px-10 md:py-12 lg:min-h-[640px] lg:grid-cols-[1fr_440px] lg:items-stretch">
          <div className="flex flex-col justify-end text-white lg:pb-4">
            <h2 className="max-w-xl text-4xl font-medium leading-[1.08] tracking-tight md:text-6xl">{e.title}</h2>
            <p className="mt-4 max-w-md text-white/80">{e.body}</p>
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
              {contacts.map((c) => (
                <div key={c.label}>
                  <dt className="text-xs text-white/60">{c.label}</dt>
                  <dd className="mt-0.5 font-medium">
                    <a href={c.href} dir={c.ltr ? "ltr" : undefined} className="hover:underline">
                      {c.value}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 whitespace-pre-line text-sm text-white/60">
              {e.address.replace("\n", ", ")} · {e.hours}
            </p>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-xl shadow-navy/20 md:p-8">
            {status === "done" ? (
              <div className="fade-in flex h-full min-h-[460px] flex-col items-center justify-center text-center" role="status">
                <Icon name="check" className="h-10 w-10 text-brand" />
                <h3 className="mt-5 text-2xl font-semibold text-ink">{f.successTitle}</h3>
                <p className="mt-2 max-w-sm text-sm text-muted">{f.successBody}</p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-8 rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold text-ink hover:bg-sand"
                >
                  {f.again}
                </button>
              </div>
            ) : (
              <form noValidate onSubmit={onSubmit}>
                <h3 className="text-2xl font-medium tracking-tight text-ink">{f.cardTitle}</h3>
                <p className="mt-2 text-sm text-muted">{f.cardNote}</p>

                <fieldset className="mt-6">
                  <legend className={label}>{f.type}</legend>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(f.types).map(([value, text]) => (
                      <label
                        key={value}
                        className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                          type === value ? "border-navy bg-navy text-white" : "border-ink/15 text-ink/75 hover:border-ink/40"
                        }`}
                      >
                        <input
                          type="radio"
                          name="type"
                          value={value}
                          checked={type === value}
                          onChange={() => {
                            setType(value);
                            setSubtype("");
                          }}
                          className="sr-only"
                        />
                        {text}
                      </label>
                    ))}
                  </div>
                </fieldset>

                {subs && (
                  <fieldset key={type} className="fade-in mt-4">
                    <legend className={label}>{f.subtypeLabel}</legend>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(subs).map(([value, text]) => (
                        <label
                          key={value}
                          className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                            subtype === value ? "border-brand bg-brand text-white" : "border-ink/15 text-ink/75 hover:border-ink/40"
                          }`}
                        >
                          <input
                            type="radio"
                            name="subtype"
                            value={value}
                            checked={subtype === value}
                            onChange={() => setSubtype(value)}
                            className="sr-only"
                          />
                          {text}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}

                <div className="mt-5 space-y-4">
                  <div>
                    <label htmlFor="name" className={label}>{f.name} *</label>
                    <div className={field("user", !!errors.name)}>
                      <input id="name" name="name" autoComplete="name" className={input} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
                    </div>
                    {err("name")}
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className={label}>{f.email} *</label>
                      <div className={field("mail", !!errors.email)}>
                        <input id="email" name="email" type="email" dir="ltr" autoComplete="email" className={`${input} rtl:text-right`} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
                      </div>
                      {err("email")}
                    </div>
                    <div>
                      <label htmlFor="phone" className={label}>{f.phone} *</label>
                      <div className={field("phone", !!errors.phone)}>
                        <input id="phone" name="phone" type="tel" dir="ltr" autoComplete="tel" placeholder="+968" className={`${input} rtl:text-right`} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} />
                      </div>
                      {err("phone")}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="company" className={label}>{f.company}</label>
                    <div className={field("building", false)}>
                      <input id="company" name="company" autoComplete="organization" className={input} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className={label}>{f.message} *</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      className={`w-full resize-none rounded-2xl border bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-ink/40 ${errors.message ? "border-red-400" : "border-ink/15"}`}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                    />
                    {err("message")}
                  </div>
                </div>

                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                <label className="mt-5 flex items-start gap-3 text-xs leading-relaxed text-muted">
                  <input type="checkbox" name="consent" className="mt-0.5 h-4 w-4 shrink-0 accent-navy" aria-describedby={errors.consent ? "consent-error" : undefined} />
                  {f.consent}
                </label>
                {err("consent")}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-6 w-full rounded-full bg-navy py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand disabled:opacity-60"
                >
                  {status === "sending" ? f.sending : f.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
