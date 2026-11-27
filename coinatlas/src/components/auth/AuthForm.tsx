"use client";

import Link from "next/link";
import { useState } from "react";

type Mode = "login" | "signup";

type Props = {
  mode: Mode;
};

export default function AuthForm({ mode }: Props) {
  const [showPwd, setShowPwd] = useState(false);
  const [remember, setRemember] = useState(true);
  const [agree, setAgree] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [touched, setTouched] = useState(false);
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");

  const emailValid = /\S+@\S+\.\S+/.test(email);
  const pwdValid = pwd.length >= 8;
  const canSubmit =
    emailValid && pwdValid && (mode === "login" || agree) && !submitting;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!canSubmit) return;
    setSubmitting(true);
    setTimeout(() => setSubmitting(false), 1100);
  }

  const pwdStrength = scorePassword(pwd);

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 gap-2.5">
        <SocialButton
          provider="google"
          label={mode === "login" ? "Continue with Google" : "Sign up with Google"}
        />
        <div className="grid grid-cols-2 gap-2.5">
          <SocialButton provider="apple" label="Apple" />
          <SocialButton provider="wallet" label="Wallet" />
        </div>
      </div>

      <div className="relative my-2">
        <div className="h-px bg-[var(--border)]" />
        <span className="absolute inset-0 -top-2.5 mx-auto w-fit px-3 bg-[var(--bg)] text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-semibold">
          or continue with email
        </span>
      </div>

      <Field
        label="Email"
        type="email"
        value={email}
        onChange={setEmail}
        placeholder="you@example.com"
        autoComplete="email"
        error={touched && !emailValid ? "Enter a valid email address." : undefined}
        icon={
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 7l9 6 9-6" />
            <rect x="3" y="5" width="18" height="14" rx="2" />
          </svg>
        }
      />

      <div>
        <Field
          label="Password"
          type={showPwd ? "text" : "password"}
          value={pwd}
          onChange={setPwd}
          placeholder={mode === "login" ? "Enter your password" : "At least 8 characters"}
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          error={touched && !pwdValid ? "Password must be at least 8 characters." : undefined}
          icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="11" width="16" height="10" rx="2" />
              <path d="M8 11V8a4 4 0 1 1 8 0v3" />
            </svg>
          }
          trailing={
            <button
              type="button"
              onClick={() => setShowPwd((s) => !s)}
              className="text-[var(--text-muted)] hover:text-[var(--text)] text-xs font-semibold"
              aria-label={showPwd ? "Hide password" : "Show password"}
            >
              {showPwd ? "Hide" : "Show"}
            </button>
          }
        />
        {mode === "signup" && pwd.length > 0 && (
          <div className="mt-2 flex items-center gap-2" aria-live="polite">
            <div className="flex-1 grid grid-cols-4 gap-1">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-colors ${
                    i < pwdStrength.score
                      ? pwdStrength.tone
                      : "bg-[var(--bg-muted)]"
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] font-semibold text-[var(--text-muted)] w-16 text-right">
              {pwdStrength.label}
            </span>
          </div>
        )}
      </div>

      {mode === "login" ? (
        <div className="flex items-center justify-between text-sm">
          <label className="inline-flex items-center gap-2 cursor-pointer select-none">
            <Checkbox checked={remember} onChange={() => setRemember((r) => !r)} />
            <span className="text-[var(--text)]">Remember me</span>
          </label>
          <Link
            href="/login"
            className="text-brand-600 dark:text-brand-300 hover:underline font-semibold"
          >
            Forgot password?
          </Link>
        </div>
      ) : (
        <label className="flex items-start gap-2.5 text-sm cursor-pointer select-none">
          <Checkbox checked={agree} onChange={() => setAgree((a) => !a)} />
          <span className="text-[var(--text-muted)] leading-snug">
            I agree to the{" "}
            <Link href="/terms" className="text-[var(--text)] underline">
              Terms
            </Link>{" "}
            &amp;{" "}
            <Link href="/privacy" className="text-[var(--text)] underline">
              Privacy Policy
            </Link>
            , and confirm I am 18+.
          </span>
        </label>
      )}

      <button
        type="submit"
        disabled={!canSubmit}
        className="w-full inline-flex items-center justify-center gap-2 px-4 h-11 rounded-lg bg-brand-500 hover:bg-brand-600 disabled:bg-brand-300 disabled:cursor-not-allowed text-white text-sm font-bold tracking-wide transition-colors shadow-sm"
      >
        {submitting && (
          <svg
            className="animate-spin"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden
          >
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" strokeOpacity="0.3" />
            <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
        )}
        {mode === "login"
          ? submitting
            ? "Signing in…"
            : "Log in"
          : submitting
          ? "Creating account…"
          : "Create account"}
      </button>

      <div className="text-sm text-[var(--text-muted)] text-center">
        {mode === "login" ? (
          <>
            New to Coin Atlas?{" "}
            <Link
              href="/signup"
              className="text-brand-600 dark:text-brand-300 font-semibold hover:underline"
            >
              Create an account
            </Link>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-brand-600 dark:text-brand-300 font-semibold hover:underline"
            >
              Log in
            </Link>
          </>
        )}
      </div>

      <div className="mt-2 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border)] px-3 py-2 text-[11px] text-[var(--text-muted)] leading-snug">
        Demo build — no accounts are actually created or stored. This UI is for
        portfolio preview only.
      </div>
    </form>
  );
}

function Field({
  label,
  type,
  value,
  onChange,
  placeholder,
  autoComplete,
  icon,
  trailing,
  error,
}: {
  label: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  autoComplete?: string;
  icon?: React.ReactNode;
  trailing?: React.ReactNode;
  error?: string;
}) {
  return (
    <label className="block">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
          {label}
        </span>
      </div>
      <div
        className={`relative flex items-center rounded-lg border bg-[var(--bg-subtle)] focus-within:bg-[var(--bg)] transition-colors ${
          error
            ? "border-negative"
            : "border-[var(--border)] focus-within:border-brand-400"
        }`}
      >
        {icon && (
          <span className="pl-3 text-[var(--text-muted)] flex-shrink-0" aria-hidden>
            {icon}
          </span>
        )}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className="flex-1 bg-transparent px-3 h-11 text-sm focus:outline-none placeholder:text-[var(--text-muted)]/70"
        />
        {trailing && <span className="pr-3">{trailing}</span>}
      </div>
      {error && (
        <div className="mt-1.5 text-[11px] text-negative font-medium">
          {error}
        </div>
      )}
    </label>
  );
}

function Checkbox({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <span
      role="checkbox"
      aria-checked={checked}
      tabIndex={0}
      onClick={onChange}
      onKeyDown={(e) => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          onChange();
        }
      }}
      className={`inline-flex items-center justify-center w-4 h-4 rounded border transition-colors shrink-0 ${
        checked
          ? "bg-brand-500 border-brand-500"
          : "bg-[var(--bg)] border-[var(--border)]"
      }`}
    >
      {checked && (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M5 12l4 4 10-10"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </span>
  );
}

function SocialButton({
  provider,
  label,
}: {
  provider: "google" | "apple" | "wallet";
  label: string;
}) {
  return (
    <button
      type="button"
      className="w-full inline-flex items-center justify-center gap-2 px-4 h-11 rounded-lg border border-[var(--border)] bg-[var(--bg)] hover:bg-[var(--bg-subtle)] transition-colors text-sm font-semibold"
    >
      <ProviderIcon provider={provider} />
      <span>{label}</span>
    </button>
  );
}

function ProviderIcon({ provider }: { provider: "google" | "apple" | "wallet" }) {
  if (provider === "google") {
    return (
      <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
        <path
          fill="#FFC107"
          d="M43.6 20.5H42V20H24v8h11.3c-1.7 4.7-6.2 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20c11 0 19.7-7.9 19.7-20 0-1.3-.1-2.5-.4-3.5z"
        />
        <path
          fill="#FF3D00"
          d="M6.3 14.7l6.6 4.8C14.7 16.1 19 13 24 13c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"
        />
        <path
          fill="#4CAF50"
          d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.1 0-9.5-3.3-11.2-7.9l-6.5 5C9.6 39.6 16.2 44 24 44z"
        />
        <path
          fill="#1976D2"
          d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.1 5.6l6.2 5.2c-.4.4 6.6-4.8 6.6-14.8 0-1.3-.1-2.5-.4-3.5z"
        />
      </svg>
    );
  }
  if (provider === "apple") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M16.4 12.7c0-2.4 2-3.6 2.1-3.6-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.6.9-.8 0-1.9-.9-3.1-.8-1.6 0-3.1.9-3.9 2.4-1.7 2.9-.4 7.2 1.2 9.6.8 1.1 1.7 2.4 2.9 2.4 1.2-.1 1.6-.8 3.1-.8 1.4 0 1.8.8 3.1.7 1.3 0 2.1-1.2 2.9-2.3.9-1.3 1.3-2.6 1.3-2.7 0 0-2.5-1-2.5-3.9zM14.2 5.5c.7-.8 1.1-2 1-3.1-1 .1-2.2.7-2.9 1.5-.7.7-1.2 1.9-1.1 3 1.1.1 2.3-.5 3-1.4z" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="6" width="18" height="13" rx="2.5" />
      <path d="M17 11v3" />
      <circle cx="17" cy="12.5" r="0.9" fill="currentColor" stroke="none" />
      <path d="M3 9h15" />
    </svg>
  );
}

function scorePassword(pwd: string) {
  let score = 0;
  if (pwd.length >= 8) score++;
  if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) score++;
  if (/\d/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  const labels = ["Too short", "Weak", "Okay", "Strong", "Excellent"];
  const tones = [
    "bg-[var(--bg-muted)]",
    "bg-negative",
    "bg-yellow-500",
    "bg-emerald-500",
    "bg-emerald-500",
  ];
  return { score, label: labels[score], tone: tones[score] };
}
