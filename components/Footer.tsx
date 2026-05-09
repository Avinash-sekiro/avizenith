"use client";

import { socialLinks } from "./data/portfolioData";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 py-12">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-8 px-4 sm:px-6 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <div className="font-headline text-lg font-bold">AVIZENITH</div>
          <p className="mt-1 font-label text-xs uppercase tracking-[0.25em] text-on-surface/45">Digital Precision Hub</p>
        </div>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-3 md:justify-end">
          {["About", "Services", "Projects", "Process", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm text-on-surface/45 transition hover:text-white"
            >
              {item}
            </a>
          ))}
        </nav>
        <div className="flex flex-wrap items-center justify-center gap-5 md:justify-end">
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-on-surface/45 transition hover:text-white"
          >
            GitHub
          </a>
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-on-surface/45 transition hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="glass rounded-full p-2 text-on-surface/60 transition hover:text-white"
            aria-label="Back to top"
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
              <polyline points="18 15 12 9 6 15" />
            </svg>
          </a>
        </div>
      </div>
      <div className="mt-8 border-t border-white/5 pt-6 text-center">
        <p className="text-xs text-on-surface/30">Copyright 2026 AVIZENITH. All rights reserved.</p>
      </div>
    </footer>
  );
}
