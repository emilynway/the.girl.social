"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { HOST_EMAIL, hostIdeaNote, hostKinds, type HostIdea } from "@/lib/host";

const empty: HostIdea = {
  name: "",
  email: "",
  kind: hostKinds[0],
  idea: "",
  whenWhere: "",
  instagram: "",
};

const inputClasses =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-accent sm:text-sm";

function mailtoLink(form: HostIdea) {
  const subject = `Event idea from ${form.name.trim()}`;
  const body = `${hostIdeaNote(form)}\n\n${form.name.trim()}\n${form.email.trim()}`;
  return `mailto:${HOST_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Sends ideas to HubSpot when `connected`. Until the HubSpot form is set up,
 * the button opens a ready-written email instead, so no idea gets lost.
 */
export default function HostForm({ connected }: { connected: boolean }) {
  const [form, setForm] = useState<HostIdea>(empty);
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "emailed" | "error">("idle");

  function update(field: keyof HostIdea) {
    return (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!connected) {
      window.location.href = mailtoLink(form);
      setStatus("emailed");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/host", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p role="status" className="font-serif text-2xl">
        Thank you, {form.name.trim()}! We&apos;ve got your idea and will write
        back to {form.email.trim()}.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-5">
      <fieldset>
        <legend className="mb-2 text-sm font-medium">What would you like to host?</legend>
        <div className="flex flex-wrap gap-2">
          {hostKinds.map((kind) => (
            <label
              key={kind}
              className="cursor-pointer rounded-full border border-border px-4 py-2 text-sm transition hover:border-foreground has-checked:border-foreground has-checked:bg-foreground has-checked:text-background has-focus-visible:ring-2 has-focus-visible:ring-accent has-focus-visible:ring-offset-2"
            >
              <input
                type="radio"
                name="kind"
                value={kind}
                checked={form.kind === kind}
                onChange={update("kind")}
                className="sr-only"
              />
              {kind}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="mb-1 block text-sm font-medium">Your idea</span>
        <textarea
          required
          rows={4}
          maxLength={2000}
          value={form.idea}
          onChange={update("idea")}
          placeholder="A couple of lines is plenty"
          className={inputClasses}
        />
      </label>

      <label className="block">
        <span className="mb-1 block text-sm font-medium">
          When and where <span className="font-normal text-muted">(optional)</span>
        </span>
        <input
          maxLength={300}
          value={form.whenWhere}
          onChange={update("whenWhere")}
          placeholder="A Sunday at Sognsvann"
          className={inputClasses}
        />
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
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
          Instagram <span className="font-normal text-muted">(optional)</span>
        </span>
        <input
          maxLength={100}
          value={form.instagram}
          onChange={update("instagram")}
          placeholder="@yourname"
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
          : connected
            ? "Send your idea"
            : "Email your idea"}
      </button>

      <div role="status" className="text-sm text-muted">
        {status === "emailed" && (
          <p>
            Your email should now be open and ready to send. Nothing opened?
            Write to {HOST_EMAIL}.
          </p>
        )}
        {status === "error" && (
          <p>
            That didn&apos;t send, sorry.{" "}
            <a
              href={mailtoLink(form)}
              className="text-foreground underline underline-offset-4 hover:text-accent"
            >
              Email us your idea instead
            </a>
            , everything you wrote is filled in.
          </p>
        )}
      </div>
    </form>
  );
}
