"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Theme = "light" | "dark" | "system";

function readTheme(): Theme {
  if (typeof window === "undefined") return "system";
  const stored = localStorage.getItem("coinatlas-theme");
  if (stored === "light" || stored === "dark") return stored;
  return "system";
}

function applyTheme(theme: Theme) {
  if (theme === "system") {
    localStorage.removeItem("coinatlas-theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    document.documentElement.classList.toggle("dark", prefersDark);
  } else {
    localStorage.setItem("coinatlas-theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
  }
}

export default function ProfileMenu() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("system");
  const [assistant, setAssistant] = useState<"show" | "hide">("show");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTheme(readTheme());
    const a = localStorage.getItem("coinatlas-assistant");
    if (a === "hide") setAssistant("hide");
  }, []);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  function chooseTheme(t: Theme) {
    setTheme(t);
    applyTheme(t);
  }

  function chooseAssistant(v: "show" | "hide") {
    setAssistant(v);
    try {
      localStorage.setItem("coinatlas-assistant", v);
      window.dispatchEvent(
        new CustomEvent("coinatlas-assistant-change", { detail: v })
      );
    } catch {}
  }

  const segBase =
    "px-3 py-1.5 text-sm font-semibold rounded-md transition-colors";
  const segActive = "bg-[var(--bg)] text-[var(--text)] shadow-card";
  const segIdle = "text-[var(--text-muted)] hover:text-[var(--text)]";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Account menu"
        className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[var(--border)] hover:bg-[var(--bg-muted)] transition-colors text-[var(--text-muted)] hover:text-[var(--text)]"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4 4-7 8-7s8 3 8 7" />
        </svg>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full mt-2 w-[340px] rounded-2xl border border-[var(--border)] bg-[var(--bg)] shadow-card overflow-hidden z-50 animate-fade-in"
        >
          <div className="p-4">
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="flex-1 inline-flex items-center justify-center px-4 py-2 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold transition-colors"
              >
                Log In
              </Link>
              <Link
                href="/signup"
                onClick={() => setOpen(false)}
                className="flex-1 inline-flex items-center justify-center px-4 py-2 rounded-lg border border-brand-500 text-brand-600 dark:text-brand-300 hover:bg-brand-500 hover:text-white text-sm font-semibold transition-colors"
              >
                Sign Up
              </Link>
              <Link
                href="/pro"
                onClick={() => setOpen(false)}
                aria-label="Coin Atlas Premium"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg hover:bg-[var(--bg-muted)] text-brand-500 transition-colors"
                title="Coin Atlas Premium"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M3 9l4-6h10l4 6-9 12L3 9zm5.4-4l-2 3h11.2l-2-3H8.4z" />
                </svg>
              </Link>
            </div>
          </div>

          <div className="border-t border-[var(--border)]" />

          <Link
            href="/api"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between px-4 py-3 text-sm hover:bg-[var(--bg-subtle)] transition-colors"
          >
            <span className="font-medium">API Dashboard</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--text-muted)]">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </Link>

          <div className="border-t border-[var(--border)]" />

          <button
            type="button"
            className="flex w-full items-center justify-between px-4 py-3 text-sm hover:bg-[var(--bg-subtle)] transition-colors"
          >
            <span className="font-medium">Language</span>
            <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
              English
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </span>
          </button>

          <button
            type="button"
            className="flex w-full items-center justify-between px-4 py-3 text-sm hover:bg-[var(--bg-subtle)] transition-colors"
          >
            <span className="font-medium">Currency</span>
            <span className="inline-flex items-center gap-2 text-[var(--text-muted)]">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-positive text-white text-[10px] font-bold">
                $
              </span>
              USD
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </span>
          </button>

          <div className="border-t border-[var(--border)]" />

          <div className="px-4 py-3 flex items-center justify-between gap-3">
            <span className="text-sm font-medium">Theme</span>
            <div className="inline-flex rounded-lg bg-[var(--bg-muted)] p-1 gap-0.5">
              <button
                type="button"
                onClick={() => chooseTheme("light")}
                className={`${segBase} ${theme === "light" ? segActive : segIdle}`}
              >
                Light
              </button>
              <button
                type="button"
                onClick={() => chooseTheme("dark")}
                className={`${segBase} ${theme === "dark" ? segActive : segIdle}`}
              >
                Dark
              </button>
              <button
                type="button"
                onClick={() => chooseTheme("system")}
                className={`${segBase} ${theme === "system" ? segActive : segIdle}`}
              >
                System
              </button>
            </div>
          </div>

          <div className="px-4 py-3 flex items-center justify-between gap-3">
            <span className="text-sm font-medium">Atlas AI Assistant</span>
            <div className="inline-flex rounded-lg bg-[var(--bg-muted)] p-1 gap-0.5">
              <button
                type="button"
                onClick={() => chooseAssistant("show")}
                className={`${segBase} ${assistant === "show" ? segActive : segIdle}`}
              >
                Show
              </button>
              <button
                type="button"
                onClick={() => chooseAssistant("hide")}
                className={`${segBase} ${assistant === "hide" ? segActive : segIdle}`}
              >
                Hide
              </button>
            </div>
          </div>

          <div className="border-t border-[var(--border)]" />

          <div className="p-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[var(--bg-muted)] hover:bg-[var(--bg-subtle)] text-sm font-semibold transition-colors"
            >
              Get listed
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
                <path
                  d="M2 4l4 4 4-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <Link
              href="/api"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[var(--bg-muted)] hover:bg-[var(--bg-subtle)] text-sm font-semibold transition-colors"
            >
              API
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
