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
      <div className="rounded-sm border border-emerald/30 bg-emerald-tint px-5 py-6" role="status">
        <p className="font-display text-lg text-emerald-strong">Message sent</p>
        <p className="mt-2 text-sm text-ink-muted">{feedback}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <label htmlFor="name" className="block text-xs font-medium uppercase tracking-wide text-ink-faint">Name</label>
        <input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1.5 w-full rounded-sm border border-line bg-paper-raised px-3 py-2.5 text-sm text-ink outline-none focus-visible:border-emerald"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name && <p id="name-error" className="mt-1 text-xs text-rust">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block text-xs font-medium uppercase tracking-wide text-ink-faint">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5 w-full rounded-sm border border-line bg-paper-raised px-3 py-2.5 text-sm text-ink outline-none focus-visible:border-emerald"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && <p id="email-error" className="mt-1 text-xs text-rust">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-medium uppercase tracking-wide text-ink-faint">Message</label>
        <textarea
          id="message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1.5 w-full resize-y rounded-sm border border-line bg-paper-raised px-3 py-2.5 text-sm text-ink outline-none focus-visible:border-emerald"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && <p id="message-error" className="mt-1 text-xs text-rust">{errors.message}</p>}
      </div>

      {errors.general && (
        <p role="alert" className="rounded-sm border border-rust/30 bg-rust/5 px-4 py-3 text-sm text-rust">
          {errors.general}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center rounded-sm bg-emerald px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-strong disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
