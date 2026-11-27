"use client";

import { useEffect, useState } from "react";

export default function AskAtlasAI() {
  const [visible, setVisible] = useState(true);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const v = localStorage.getItem("coinatlas-assistant");
    if (v === "hide") setVisible(false);

    function onStorage(e: StorageEvent) {
      if (e.key === "coinatlas-assistant") {
        setVisible(e.newValue !== "hide");
      }
    }
    function onCustom(e: Event) {
      const v = (e as CustomEvent<string>).detail;
      setVisible(v !== "hide");
    }
    function onScroll() {
      setShowTop(window.scrollY > 480);
    }

    window.addEventListener("storage", onStorage);
    window.addEventListener("coinatlas-assistant-change", onCustom);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("coinatlas-assistant-change", onCustom);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      {showTop && (
        <button
          type="button"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: "smooth" })
          }
          aria-label="Back to top"
          className="fixed right-4 sm:right-6 bottom-16 z-30 w-10 h-10 rounded-full bg-[var(--text)] text-[var(--bg)] shadow-card hover:opacity-90 inline-flex items-center justify-center transition-opacity"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </button>
      )}

      {visible && (
        <div className="fixed left-1/2 -translate-x-1/2 bottom-12 z-30 w-[92%] max-w-xl">
          <div className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] shadow-card px-4 py-2.5">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-br from-brand-400 to-brand-700 text-white text-[11px] font-bold">
              AI
            </span>
            <input
              type="text"
              placeholder="Ask Atlas AI anything about crypto…"
              className="flex-1 bg-transparent text-sm focus:outline-none placeholder:text-[var(--text-muted)]"
            />
            <kbd className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-[var(--bg-muted)] text-[10px] font-mono text-[var(--text-muted)]">
              Shift + /
            </kbd>
            <button
              type="button"
              aria-label="Hide Atlas AI"
              onClick={() => {
                setVisible(false);
                try {
                  localStorage.setItem("coinatlas-assistant", "hide");
                  window.dispatchEvent(
                    new CustomEvent("coinatlas-assistant-change", {
                      detail: "hide",
                    })
                  );
                } catch {}
              }}
              className="text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 19c-7 0-11-7-11-7a17.51 17.51 0 0 1 3.92-4.94" />
                <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 7 11 7a17.49 17.49 0 0 1-2.16 3.19" />
                <path d="M14.12 14.12A3 3 0 1 1 9.88 9.88" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
