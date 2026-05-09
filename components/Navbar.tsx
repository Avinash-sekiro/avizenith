"use client";

import { useState } from "react";
import Image from "next/image";
import brandLogo from "./assets/logo/logo.png";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="nav-shell fixed left-0 top-0 z-50 w-full pb-3 pt-[max(0.5rem,env(safe-area-inset-top))] md:pb-4 md:pt-6">
      <div className="relative mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6 md:px-8">
        <a
          href="#"
          className="flex min-w-0 shrink items-center gap-2 text-white sm:gap-3"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src={brandLogo}
            alt="Avizenith"
            width={44}
            height={44}
            className="h-9 w-9 shrink-0 object-contain sm:h-11 sm:w-11"
            priority
          />
          <span className="truncate font-serif text-lg tracking-wide sm:text-2xl">Avizenith</span>
        </a>

        <div className="hidden items-center gap-6 rounded-full border border-white/10 bg-white/20 px-7 py-3 shadow-[0_4px_12px_rgba(0,0,0,0.1)] backdrop-blur-md lg:flex lg:gap-8 lg:px-8">
          {NAV_LINKS.map(({ label, href }) => (
            <a key={label} href={href} className="text-[15px] font-medium text-white/90 transition hover:text-white">
              {label}
            </a>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 rounded-lg bg-white py-2 pl-3 pr-2 text-xs font-semibold text-black transition hover:bg-white/90 sm:gap-3 sm:pl-5 sm:text-[15px]"
          >
            <span className="max-[380px]:hidden">Get in Touch</span>
            <span className="hidden max-[380px]:inline">Contact</span>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="sm:h-6 sm:w-6">
              <circle cx="12" cy="12" r="12" fill="black" />
              <path d="M10.5 8L14.5 12L10.5 16" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition hover:bg-white/15 lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>

        {menuOpen ? (
          <>
            <button
              type="button"
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            />
            <div className="absolute left-4 right-4 top-[calc(100%+0.35rem)] z-50 flex flex-col gap-0.5 rounded-2xl border border-white/10 bg-[#10131b]/96 p-2 shadow-2xl backdrop-blur-xl lg:hidden">
              {NAV_LINKS.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="rounded-xl px-4 py-3 text-[15px] font-medium text-white/90 transition hover:bg-white/10 hover:text-white"
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              ))}
            </div>
          </>
        ) : null}
      </div>
    </nav>
  );
}
