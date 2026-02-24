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
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="relative flex h-9 w-9 items-center justify-center rounded border-2 border-orange-500">
            <span className="text-white font-bold text-lg leading-none">B</span>
            <span
              className="absolute left-0.5 top-0 bottom-0 w-px bg-orange-500/60"
              aria-hidden
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-bold text-white text-lg tracking-tight">
              BEMBEX
            </span>
            <span className="text-orange-500 text-xs font-medium -mt-0.5">
              LAB
            </span>
          </span>
        </Link>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`
                text-sm font-medium text-white transition-colors
                ${item.active ? "relative text-white" : "text-white/90 hover:text-white"}
              `}
            >
              {item.label}
              {item.active && (
                <span
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-orange-500 rounded-full shadow-[0_0_12px_rgba(249,115,22,0.6)]"
                  aria-hidden
                />
              )}
            </Link>
          ))}
        </div>

        {/* Book a call */}
        <Link
          href="/book"
          className="shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-orange-500 text-white text-sm font-medium hover:bg-orange-500/10 transition-colors"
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
