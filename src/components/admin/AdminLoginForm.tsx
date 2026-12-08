"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";

export function AdminLoginForm({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState("admin@currivo.local");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Sign-in failed.");
        setLoading(false);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
      setLoading(false);
    }
  }

  if (!configured) {
    return (
      <div className="rounded-xl border border-border bg-surface p-6 text-sm text-ink-secondary">
        <p className="font-medium text-ink">Admin authentication is not configured</p>
        <p className="mt-2 leading-relaxed">
          To protect this portal, no default password is shipped in source code. Add the
          following server-only environment variables in <code className="font-mono">.env.local</code>{" "}
          (or your hosting dashboard), then restart the server:
        </p>
        <pre className="mt-4 overflow-x-auto rounded-lg border border-dark-border bg-dark p-4 font-mono text-xs text-on-dark">
          {`ADMIN_EMAIL=admin@currivo.local\nADMIN_PASSWORD=your-strong-password\nAUTH_SECRET=your-random-signing-secret`}
        </pre>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-border bg-bg p-6 shadow-sm">
      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-ink-secondary">
        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Administrator Sign In</span>
      </div>

      <div>
        <label htmlFor="admin-email" className="block text-xs font-medium text-ink-secondary">
          Email
        </label>
        <input
          id="admin-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-ink outline-none focus:border-ink focus:bg-bg"
        />
      </div>

      <div>
        <label htmlFor="admin-password" className="block text-xs font-medium text-ink-secondary">
          Password
        </label>
        <input
          id="admin-password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-ink outline-none focus:border-ink focus:bg-bg"
        />
      </div>

      {error && (
        <p role="alert" className="rounded-lg border border-negative/30 bg-negative-tint px-3.5 py-2.5 text-xs text-negative">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-dark px-4 py-2.5 text-sm font-medium text-on-dark transition-colors hover:bg-dark/85 disabled:opacity-50"
      >
        {loading ? "Signing in…" : "Sign in to Currivo Admin"}
      </button>
    </form>
  );
}
