"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Loader2, Lock, LogIn, Mail, User, Eye, EyeOff } from "lucide-react";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") ?? "/account";
  const isLogin = mode === "login";

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState<string | null>(() => searchParams.get("auth") === "google_not_configured" ? "Google sign-in is not configured yet." : searchParams.get("auth") === "google_failed" ? "Google sign-in could not be completed. Please try again." : null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const passwordInputType = showPassword ? "text" : "password";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(isLogin ? "/api/auth/login" : "/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { error?: string; user?: { id: string; role?: string } };
      if (!res.ok || !data.user) {
        setError(data.error ?? "Something went wrong. Please try again.");
        setLoading(false);
        return;
      }
      const role = data.user.role ?? "CUSTOMER";
      const isStaff = role === "ADMIN" || role === "STAFF";
      const defaultNext = isStaff && next === "/account" ? "/admin" : "/account";
      const safeNext = next.startsWith("/") && !next.startsWith("//") ? (next === "/account" ? defaultNext : next) : defaultNext;
      router.push(safeNext);
      router.refresh();
    } catch {
      setError("Network error - please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md">
      <form onSubmit={submit} className="rounded-[16px] border border-[var(--color-edge)] bg-white p-6 lg:p-8 shadow-sm">
        <div className="text-center">
          <p className="eyebrow">{isLogin ? "Welcome back" : "Join the club"}</p>
          <h1 className="mt-2 font-display text-2xl font-bold text-[#171717]">
            {isLogin ? "Log in to your account" : "Create a free account"}
          </h1>
          <p className="mt-1.5 text-sm text-[var(--zed-text-body)]">
            {isLogin ? "Track orders, save favourites & checkout faster." : "Save addresses, get occasion reminders & faster checkout."}
          </p>
        </div>

        {!isLogin && (
          <div>
            <label className="label" htmlFor="a-name">Full name</label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--zed-text-body)]" />
              <input id="a-name" className="field auth-field pl-9 relative z-10 pointer-events-auto select-text" placeholder="Jane Mwangi" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </div>
          </div>
        )}

        <div>
          <label className="label" htmlFor="a-email">Email</label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--zed-text-body)]" />
            <input id="a-email" type="email" autoComplete="email" className="field auth-field pl-9 relative z-10 pointer-events-auto select-text" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          </div>
        </div>

        <div>
          <label className="label" htmlFor="a-password">Password</label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--zed-text-body)]" />
            <input
              id="a-password"
              type={passwordInputType}
              autoComplete={isLogin ? "current-password" : "new-password"}
              className="field auth-field pl-9 relative z-10 pointer-events-auto select-text"
              placeholder={isLogin ? "Enter your password" : "Create a password"}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              minLength={isLogin ? 1 : 8}
            />
            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute right-2 top-1/2 z-20 grid size-9 -translate-y-1/2 place-items-center rounded-[8px] text-[var(--zed-text-body)] transition-colors hover:bg-[var(--zed-milk-white)] hover:text-[#C0266D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C0266D]"
            >
              {showPassword ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
            </button>
            {isLogin ? null : <p className="mt-1 text-xs text-[var(--zed-text-muted)]">At least 8 characters.</p>}
          </div>
          {error && <p role="alert" aria-live="polite" className="rounded-[10px] bg-[color-mix(in_srgb,#C0266D_8%,white)] px-4 py-3 text-sm text-[#C0266D]">{error}</p>}
        </div>

        <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#C0266D] py-3.5 text-sm font-bold uppercase tracking-wider text-white disabled:opacity-50 hover:bg-[#a01e5a] transition-colors">
          {loading ? <Loader2 className="size-4 animate-spin" /> : <LogIn className="size-4" />}
          {isLogin ? "Log in" : "Create account"}
        </button>

        <div className="flex items-center gap-3 text-xs text-[var(--zed-text-muted)]">
          <span className="h-px flex-1 bg-[var(--color-edge)]" />
          <span>OR</span>
          <span className="h-px flex-1 bg-[var(--color-edge)]" />
        </div>

        <a
          href={`/api/auth/google?next=${encodeURIComponent(next)}`}
          className="flex w-full items-center justify-center gap-3 rounded-[10px] border border-[var(--color-edge)] bg-white py-3 text-sm font-semibold text-[#171717] transition hover:bg-[#FAFAF7] hover:border-[#C0266D]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C0266D]"
        >
          <span aria-hidden="true" className="font-bold text-base">G</span>
          Continue with Google
        </a>

        <p className="pt-1 text-center text-sm text-[var(--zed-text-body)]">
          {isLogin ? (
            <>
              New to ZED? <Link className="font-semibold text-[#C0266D] underline underline-offset-2 hover:text-[#4A1F42]" href={`/register${next !== "/account" ? `?next=${encodeURIComponent(next)}` : ""}`}>Create an account</Link>
            </>
          ) : (
            <>
              Already have an account? <Link className="font-semibold text-[#C0266D] underline underline-offset-2 hover:text-[#4A1F42]" href={`/login${next !== "/account" ? `?next=${encodeURIComponent(next)}` : ""}`}>Log in</Link>
            </>
          )}
        </p>

        {isLogin && (
          <p className="text-center text-xs">
            <Link className="text-[var(--zed-text-body)] underline underline-offset-2 hover:text-[#C0266D]" href="/forgot-password">Forgot your password?</Link>
          </p>
        )}
      </form>
    </div>
  );
}
