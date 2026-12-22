"use client";

import { useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import {
  HUBSPOT_SAVES_PARTNER_MESSAGE,
  PARTNER_EMAIL,
  partnerNote,
  partnerOptions,
  type PartnerInquiry,
} from "@/lib/partner";

const empty: PartnerInquiry = {
  name: "",
  email: "",
  company: "",
  website: "",
  message: "",
  options: [],
};

const inputClasses =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-accent sm:text-sm";

function mailtoLink(form: PartnerInquiry) {
  const subject = `Partnership idea from ${form.company.trim()}`;
  const body = `${partnerNote(form)}\n\n${form.name.trim()}, ${form.company.trim()}\n${form.email.trim()}`;
  return `mailto:${PARTNER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function send(form: PartnerInquiry) {
  return fetch("/api/partner", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
    keepalive: true,
  });
}

/**
 * The three ways to partner, and the form they lead to. Choosing one ticks it
 * in the form. `children` sits between the two.
 */
export default function PartnerOptions({ children }: { children?: ReactNode }) {
  const [form, setForm] = useState<PartnerInquiry>(empty);
  const [status, setStatus] = useState<
    "idle" | "pick" | "loading" | "sent" | "emailed" | "error"
  >("idle");
  const formRef = useRef<HTMLElement>(null);

  function update(field: Exclude<keyof PartnerInquiry, "options">) {
    return (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  function toggle(id: string) {
    setStatus("idle");
    setForm((f) => ({
      ...f,
      options: f.options.includes(id)
        ? f.options.filter((option) => option !== id)
        : [...f.options, id],
    }));
  }

  function choose(id: string) {
    setStatus("idle");
    setForm((f) => (f.options.includes(id) ? f : { ...f, options: [...f.options, id] }));
    formRef.current?.focus({ preventScroll: true });
    formRef.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (form.options.length === 0) {
      setStatus("pick");
      return;
    }

    if (!HUBSPOT_SAVES_PARTNER_MESSAGE) {
      // Saves the contact; the email carries the message.
      send(form).catch(() => {});
      window.location.href = mailtoLink(form);
      setStatus("emailed");
      return;
    }

    setStatus("loading");
    try {
      const res = await send(form);
      if (!res.ok) throw new Error();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <ul className="mt-14 grid gap-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-border">
        {partnerOptions.map((option) => (
          <li
            key={option.id}
            className="flex flex-col border-t border-border pt-8 md:border-t-0 md:px-8 md:pt-0 md:first:pl-0 md:last:pr-0"
          >
            <h2 className="text-balance font-serif text-2xl font-normal tracking-[-0.01em]">
              {option.title}
            </h2>
            <p className="mt-3 text-muted md:min-h-24">{option.text}</p>
            <h3 className="mt-6 text-sm font-medium">What you get</h3>
            <ul className="mt-3 flex list-disc flex-col gap-2 pl-4 text-sm leading-relaxed text-muted marker:text-accent">
              {option.gets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {option.example && (
              <p className="mt-6 font-serif text-lg italic leading-snug">{option.example}</p>
            )}
            <div className="mt-8 md:mt-auto md:pt-8">
              <button
                type="button"
                onClick={() => choose(option.id)}
                className="rounded-lg bg-foreground px-5 py-3 text-sm font-medium text-background transition hover:bg-foreground/80"
              >
                {option.cta}
              </button>
            </div>
          </li>
        ))}
      </ul>

      {children}

      <section
        ref={formRef}
        tabIndex={-1}
        aria-labelledby="partner-form"
        className="mt-16 grid scroll-mt-8 gap-8 focus:outline-none lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-20"
      >
        <div>
          <h2
            id="partner-form"
            className="font-serif text-3xl font-normal tracking-[-0.015em]"
          >
            Tell us about your business
          </h2>
          <p className="mt-4 max-w-md text-muted">
            A few lines is enough. We&apos;ll come back to you with an idea
            that fits, and agree on the details and any cost together.
          </p>
        </div>

        {status === "sent" ? (
          <p role="status" className="font-serif text-2xl">
            Thank you, {form.name.trim()}! We&apos;ll write back to{" "}
            {form.email.trim()}.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <fieldset>
              <legend className="mb-2 text-sm font-medium">
                What are you interested in?{" "}
                <span className="font-normal text-muted">(pick any)</span>
              </legend>
              <div className="flex flex-wrap gap-2">
                {partnerOptions.map((option) => (
                  <label
                    key={option.id}
                    className="cursor-pointer rounded-full border border-border px-4 py-2 text-sm transition hover:border-foreground has-checked:border-foreground has-checked:bg-foreground has-checked:text-background has-focus-visible:ring-2 has-focus-visible:ring-accent has-focus-visible:ring-offset-2"
                  >
                    <input
                      type="checkbox"
                      checked={form.options.includes(option.id)}
                      onChange={() => toggle(option.id)}
                      className="sr-only"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
              {status === "pick" && (
                <p role="alert" className="mt-2 text-sm text-accent-dark">
                  Pick at least one, so we know where to start.
                </p>
              )}
            </fieldset>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1 block text-sm font-medium">Business name</span>
                <input
                  required
                  autoComplete="organization"
                  maxLength={150}
                  value={form.company}
                  onChange={update("company")}
                  className={inputClasses}
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-medium">
                  Website or Instagram{" "}
                  <span className="font-normal text-muted">(optional)</span>
                </span>
                <input
                  maxLength={200}
                  value={form.website}
                  onChange={update("website")}
                  className={inputClasses}
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-medium">Your name</span>
                <input
                  required
                  autoComplete="name"
                  maxLength={100}
                  value={form.name}
                  onChange={update("name")}
                  className={inputClasses}
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-medium">Email</span>
                <input
                  required
                  type="email"
                  autoComplete="email"
                  maxLength={200}
                  value={form.email}
                  onChange={update("email")}
                  className={inputClasses}
                />
              </label>
            </div>

            <label className="block">
              <span className="mb-1 block text-sm font-medium">
                What do you have in mind?{" "}
                <span className="font-normal text-muted">(optional)</span>
              </span>
              <textarea
                rows={4}
                maxLength={2000}
                value={form.message}
                onChange={update("message")}
                className={inputClasses}
              />
            </label>

            <button
              type="submit"
              disabled={status === "loading"}
              className="self-start rounded-lg bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:bg-foreground/80 disabled:opacity-60"
            >
              {status === "loading"
                ? "Sending..."
                : HUBSPOT_SAVES_PARTNER_MESSAGE
                  ? "Send"
                  : "Write the email"}
            </button>

            <div role="status" className="text-sm text-muted">
              {status === "emailed" && (
                <p>
                  Your email should now be open. Press send there and
                  it&apos;s on its way to us. Nothing opened? Write to{" "}
                  {PARTNER_EMAIL}.
                </p>
              )}
              {status === "error" && (
                <p>
                  That didn&apos;t send, sorry.{" "}
                  <a
                    href={mailtoLink(form)}
                    className="text-foreground underline underline-offset-4 hover:text-accent"
                  >
                    Email us instead
                  </a>
                  , everything you wrote is filled in.
                </p>
              )}
            </div>
          </form>
        )}
      </section>
    </>
  );
}
