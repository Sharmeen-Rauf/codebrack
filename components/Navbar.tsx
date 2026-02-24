"use client";

import Link from "next/link";

const NAV_LINKS = [
  { label: "Home", href: "/", active: true },
  { label: "About us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Packages", href: "/packages" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact us", href: "/contact" },
];

export default function Navbar() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06]"
      style={{ background: "var(--bg-nav)" }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="relative flex h-9 w-9 items-center justify-center rounded border-2 border-brand">
            <span className="text-white font-bold text-lg leading-none">B</span>
            <span
              className="absolute left-0.5 top-0 bottom-0 w-px bg-brand/60"
              aria-hidden
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-bold text-white text-lg tracking-tight">
              BEMBEX
            </span>
            <span className="text-brand text-xs font-medium -mt-0.5">LAB</span>
          </span>
        </Link>

        {/* Nav links – 32px spacing, active = orange underline + glow */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`
                text-sm font-medium transition-colors relative
                ${item.active ? "text-white" : "text-[var(--text-nav)] hover:text-white"}
              `}
              style={
                item.active
                  ? {
                      textShadow: "0 0 20px rgba(249,115,22,0.25)",
                    }
                  : undefined
              }
            >
              {item.label}
              {item.active && (
                <span
                  className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-brand shadow-underline-glow"
                  style={{
                    height: "2px",
                    boxShadow: "0 0 14px rgba(249,115,22,0.55)",
                  }}
                  aria-hidden
                />
              )}
            </Link>
          ))}
        </div>

        {/* Book a call – pill, orange border, glow, hover transition */}
        <Link
          href="/book"
          className="shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-brand text-white text-sm font-medium transition-[color,background-color,box-shadow,border-color] duration-200 hover:duration-[250ms]"
          style={{
            background: "var(--bg-btn)",
            boxShadow: "var(--btn-glow)",
            transition: "var(--transition-btn)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--btn-hover-bg)";
            e.currentTarget.style.boxShadow = "var(--btn-glow-hover)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "var(--bg-btn)";
            e.currentTarget.style.boxShadow = "var(--btn-glow)";
          }}
        >
          Book a call
          <span className="text-white" aria-hidden>
            →
          </span>
        </Link>
      </div>
    </nav>
  );
}
