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
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] backdrop-blur-md"
      style={{ background: "var(--bg-nav-translucent)" }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo – BEMBEX white, LAB white with thin orange-red underline */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="relative flex h-9 w-9 items-center justify-center rounded border-2 border-[var(--accent-outline)]">
            <span className="text-white font-bold text-lg leading-none">B</span>
            <span
              className="absolute left-0.5 top-0 bottom-0 w-px bg-[var(--accent-outline)] opacity-80"
              aria-hidden
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-bold text-white text-lg tracking-tight">
              BEMBEX
            </span>
            <span className="text-[var(--accent-outline)] text-xs font-medium -mt-0.5">
              LAB
            </span>
          </span>
        </Link>

        {/* Nav links – inside pill with glowing gradient outline */}
        <div className="hidden md:flex items-center">
          <div className="nav-pill-outline">
            <div className="nav-pill-outline-inner flex items-center gap-8">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    text-sm font-medium transition-colors relative
                    ${item.active ? "text-[var(--accent-outline)]" : "text-white/90 hover:text-white"}
                  `}
                >
                  {item.label}
                  {item.active && (
                    <span
                      className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full bg-[var(--accent-outline)]"
                      style={{
                        boxShadow: "0 0 8px var(--accent-outline)",
                      }}
                      aria-hidden
                    />
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Book a call – same glowing gradient outline pill */}
        <Link href="/book" className="nav-pill-outline shrink-0 group">
          <span className="nav-pill-outline-inner flex items-center gap-2 px-5 py-2.5 text-white/90 text-sm font-medium transition-[background-color] duration-200 group-hover:bg-[var(--btn-hover-bg)] group-hover:text-white">
            Book a call
            <span aria-hidden>→</span>
          </span>
        </Link>
      </div>
    </nav>
  );
}
