"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import MenuIcon from "./MenuIcon";
import type { MenuConfig } from "./menuConfig";

type Props = {
  config: MenuConfig;
  align?: "left" | "right" | "center";
};

export default function NavMegaMenu({ config, align = "left" }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    function onOtherOpen(e: Event) {
      const id = (e as CustomEvent<string>).detail;
      if (id !== config.id) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    window.addEventListener("coinatlas-nav-open", onOtherOpen);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("coinatlas-nav-open", onOtherOpen);
    };
  }, [config.id]);

  function toggle() {
    setOpen((o) => {
      const next = !o;
      if (next) {
        window.dispatchEvent(
          new CustomEvent("coinatlas-nav-open", { detail: config.id })
        );
      }
      return next;
    });
  }

  const widthStyle = config.width ? { width: config.width } : undefined;
  const alignClass =
    align === "right"
      ? "right-0"
      : align === "center"
      ? "left-1/2 -translate-x-1/2"
      : "left-0";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={toggle}
        aria-haspopup="menu"
        aria-expanded={open}
        className={`relative px-2.5 py-2 rounded-md text-[13px] font-semibold transition-colors inline-flex items-center gap-1 ${
          open
            ? "text-[var(--text)] bg-[var(--bg-muted)]"
            : "text-[var(--text)] hover:bg-[var(--bg-muted)]"
        }`}
      >
        {config.label}
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          aria-hidden
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path
            d="M2 3.5 5 6.5 8 3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </button>

      {open && (
        <div
          role="menu"
          className={`absolute ${alignClass} top-full mt-2 rounded-2xl border border-[var(--border)] bg-[var(--bg)] shadow-card overflow-hidden z-50 animate-fade-in max-w-[calc(100vw-2rem)]`}
          style={widthStyle}
        >
          {config.layout === "grid" ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-5 p-5">
              {config.sections.map((section, si) => (
                <div key={si}>
                  {section.heading && (
                    <div className="text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-semibold mb-3">
                      {section.heading}
                    </div>
                  )}
                  <ul className="space-y-1">
                    {section.items.map((item) => (
                      <MenuLink
                        key={item.label}
                        item={item}
                        onNavigate={() => setOpen(false)}
                      />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-3 px-1.5">
              {config.sections.map((section, si) => (
                <div key={si} className={si > 0 ? "mt-2" : ""}>
                  {section.heading && (
                    <div className="px-3 pt-2 pb-2 text-[11px] uppercase tracking-wider text-[var(--text-muted)] font-semibold">
                      {section.heading}
                    </div>
                  )}
                  <ul>
                    {section.items.map((item) => (
                      <MenuLink
                        key={item.label}
                        item={item}
                        onNavigate={() => setOpen(false)}
                      />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function MenuLink({
  item,
  onNavigate,
}: {
  item: import("./menuConfig").MenuItem;
  onNavigate: () => void;
}) {
  const content = (
    <li>
      <Link
        href={item.href}
        onClick={onNavigate}
        className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[var(--bg-subtle)] transition-colors"
      >
        <MenuIcon name={item.icon} tone={item.tone} size={36} />
        <span className="font-semibold text-[15px]">{item.label}</span>
        {item.badge && (
          <span
            className={`ml-1 text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded-md ${
              item.badge.tone === "brand"
                ? "bg-brand-500 text-white"
                : "bg-positive/15 text-positive"
            }`}
          >
            {item.badge.label}
          </span>
        )}
      </Link>
    </li>
  );
  return content;
}
