import herosec from "../assets/images/heroosec.jpeg";
import { socialLinks } from "../data/portfolioData";

export default function AboutSection() {
  return (
    <section id="about" className="section-shell grid gap-16 py-24 md:grid-cols-12 md:items-center">
      {/* Left Column: Portrait / Image */}
      <div className="reveal md:col-span-4">
        <div className="glass group relative aspect-[4/5] w-full overflow-hidden rounded-xl">
          <img src={herosec.src} alt="Hero" className="h-full w-full object-cover" />
          <div className="absolute bottom-6 left-0 w-full text-center"></div>
        </div>
      </div>

      {/* Right Column: Text Content and Icons */}
      <div className="reveal md:col-span-7 md:pl-10">
        <h2 className="font-headline text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-7xl">ABOUT ME</h2>
        <h3 className="mt-5 font-headline text-sm font-bold uppercase tracking-[0.2em] text-primary-container md:text-base">
          AVINASH - FULL-STACK ARCHITECT
        </h3>

        <p className="mt-8 text-lg leading-relaxed text-on-surface-variant">
          I&apos;m a full-stack developer and automation engineer based in Bengaluru. I&apos;ve shipped 50+ projects —
          from AI-powered research tools for medical labs to n8n pipelines that replaced entire operations teams.
        </p>
        <p className="mt-5 text-lg leading-relaxed text-on-surface-variant">
          My edge: I think in systems. I don&apos;t just build what you ask for — I map what you actually need, then build
          the version that scales.
        </p>

        <div className="mt-12 flex flex-wrap items-center gap-6 text-on-surface-variant sm:gap-7">
          <a
            href={socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-primary-container"
            aria-label="Instagram"
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-primary-container"
            aria-label="LinkedIn"
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </a>
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-primary-container"
            aria-label="GitHub"
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
            </svg>
          </a>
        </div>

        <a
          href="/resume.pdf"
          download
          className="btn-ghost mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3 font-headline text-sm font-bold transition hover:-translate-y-1"
        >
          Download Resume
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
        </a>
      </div>
    </section>
  );
}
