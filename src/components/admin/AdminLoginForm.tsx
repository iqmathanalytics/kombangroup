"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function AdminLoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setError(data.error || "Login failed.");
        return;
      }
      router.replace("/admin/dashboard");
      router.refresh();
    } catch {
      setError("Login failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="admin-fade-in mx-auto w-full max-w-md rounded-[8px] border border-line bg-white p-6 shadow-sm sm:p-8"
    >
      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold">
        Sign in
      </p>
      <h2 className="mt-2 font-heading text-2xl font-semibold text-ink">
        Admin access
      </h2>
      <p className="mt-2 text-sm text-ink/65">
        Enter the shared admin password to manage the training calendar.
      </p>

      <label className="mt-6 block text-sm font-medium text-ink">
        Password
        <input
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mt-2 w-full rounded-[6px] border border-line bg-white px-3 py-2.5 text-sm outline-none transition-colors focus:border-gold"
          required
        />
      </label>

      {error ? (
        <p className="mt-3 text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="admin-btn mt-6 inline-flex h-11 w-full items-center justify-center rounded-[6px] border border-transparent bg-black px-6 text-sm font-medium text-white hover:border-gold disabled:opacity-60"
      >
        {isSubmitting ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
