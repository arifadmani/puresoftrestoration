"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { site } from "@/lib/site";

const nav = [
  { href: "/mitigation", label: "Mitigation Firms" },
  { href: "/soft-contents-restoration", label: "What We Restore" },
  { href: "/insurance-professionals", label: "For Adjusters" },
  { href: "/cat-emergency-response", label: "Large Losses" },
];

export function Header() {
  const [open, setOpen] = React.useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b-[1.5px]"
      style={{
        background: "color-mix(in srgb, var(--color-bone) 86%, transparent)",
        backdropFilter: "saturate(140%) blur(8px)",
        WebkitBackdropFilter: "saturate(140%) blur(8px)",
        borderColor: "var(--color-ink)",
      }}
    >
      <div className="shell flex items-center justify-between gap-8 py-4">
        <Link
          href="/"
          aria-label={`${site.name} — home`}
          className="shrink-0"
        >
          <span className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/pure-soft-mark.svg" alt="" width={62} height={35} style={{ height: "clamp(26px, 7vw, 35px)", width: "auto" }} />
            <span
              style={{
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
                fontVariationSettings: "\"SOFT\" 100, \"WONK\" 1",
                fontSize: "clamp(19px, 4.8vw, 25px)",
                fontWeight: 600,
                letterSpacing: "-0.01em",
                color: "var(--color-ox)",
                whiteSpace: "nowrap",
              }}
            >
              Pure Soft Restoration
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-[26px] whitespace-nowrap"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors"
              style={{
                fontSize: "14px",
                fontWeight: 500,
                color: "var(--color-ink-2)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-ox)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-ink-2)")}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-[14px] sm:gap-[22px]">
          {site.contact.responseLineTel ? (
            <a
              href={`tel:${site.contact.responseLineTel}`}
              className="hidden xl:inline-block whitespace-nowrap text-[13px] tracking-[0.02em] transition-colors"
              style={{ color: "var(--color-ink-2)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-ox)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-ink-2)")}
            >
              {site.contact.responseLineLabel}
            </a>
          ) : null}
          <span className="hidden sm:block">
            <Link href="/contact" className="btn btn--primary">
              Contact <span className="arr">→</span>
            </Link>
          </span>
          <button
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border-[1.5px]"
            style={{
              borderColor: "var(--color-ink)",
              color: "var(--color-ink)",
            }}
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      <div
        className="lg:hidden overflow-hidden transition-[max-height,opacity] duration-200"
        style={{
          maxHeight: open ? "420px" : "0",
          opacity: open ? 1 : 0,
          borderTop: open ? "1px solid var(--color-bone-rule)" : "0",
          background: "var(--color-bone-bright)",
        }}
      >
        <nav aria-label="Mobile" className="shell py-3 flex flex-col">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="py-2.5 transition-colors"
              style={{
                fontSize: "14px",
                color: "var(--color-ink-2)",
                borderBottom: "1px solid var(--color-bone-rule)",
              }}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="py-2.5"
            style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-ox)" }}
          >
            Contact →
          </Link>
        </nav>
      </div>
    </header>
  );
}
