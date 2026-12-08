"use client";

import { useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrors({});
    setFeedback(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const json = await res.json();

      if (!res.ok) {
        setErrors(json.errors || { general: json.error || "Something went wrong. Please try again." });
        setStatus("error");
        return;
      }

      setStatus("success");
      setFeedback(json.message);
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrors({ general: "Unable to reach the server. Check your connection and try again." });
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-lg border border-border bg-surface px-6 py-7" role="status">
        <p className="font-display text-2xl text-ink">Message received</p>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{feedback}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 inline-flex items-center rounded-md border border-border-strong bg-bg px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-on-dark"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <label htmlFor="name" className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary">
          Name
        </label>
        <input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-2 w-full rounded-md border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-ink"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name && <p id="name-error" className="mt-1.5 text-xs text-negative">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-2 w-full rounded-md border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-ink"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && <p id="email-error" className="mt-1.5 text-xs text-negative">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-2 w-full resize-y rounded-md border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-ink"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && <p id="message-error" className="mt-1.5 text-xs text-negative">{errors.message}</p>}
      </div>

      {errors.general && (
        <p role="alert" className="rounded-md border border-negative/30 bg-negative-tint px-4 py-3 text-sm text-negative">
          {errors.general}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center rounded-md bg-ink px-6 py-3 text-sm font-medium text-on-dark transition-all hover:bg-ink/85 disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
