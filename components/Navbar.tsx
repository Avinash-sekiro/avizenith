import Image from "next/image";
import brandLogo from "./assets/logo/logo.png";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export default function Navbar() {
  return (
    <nav className="nav-shell fixed left-0 top-0 z-50 w-full pb-4 pt-6">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#" className="flex items-center gap-3 text-white">
          <Image
            src={brandLogo}
            alt="Avizenith"
            width={44}
            height={44}
            className="h-11 w-11 shrink-0 object-contain"
            priority
          />
          <span className="font-serif text-2xl tracking-wide">Avizenith</span>
        </a>

        <div className="hidden items-center gap-8 rounded-full border border-white/10 bg-white/20 px-8 py-3 shadow-[0_4px_12px_rgba(0,0,0,0.1)] backdrop-blur-md md:flex">
          {NAV_LINKS.map(({ label, href }) => (
            <a key={label} href={href} className="text-[15px] font-medium text-white/90 transition hover:text-white">
              {label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="flex items-center gap-3 rounded-lg bg-white pl-5 pr-2 py-2 text-[15px] font-semibold text-black transition hover:bg-white/90"
        >
          Get in Touch
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="12" fill="black" />
            <path d="M10.5 8L14.5 12L10.5 16" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </nav>
  );
}
