import backBg from "../assets/back2.png";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-4 pb-24 pt-[calc(5.25rem+env(safe-area-inset-top))] text-left sm:px-6 sm:pb-20 sm:pt-[calc(5.75rem+env(safe-area-inset-top))] md:min-h-screen md:px-8 md:pb-16 md:pt-28">
      <div
        className="hero-backdrop pointer-events-none absolute inset-0 z-0 bg-[#090c14]"
        style={{
          backgroundImage: `url(${backBg.src})`
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="w-full max-w-full md:max-w-[min(55%,36rem)] lg:max-w-[min(55%,42rem)]">
          <div className="hero-reveal glass mb-6 inline-flex max-w-full flex-wrap items-center gap-3 rounded-full px-3 py-2 sm:mb-7 sm:px-4">
            <span className="relative flex h-3 w-3 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary-container opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-secondary-container" />
            </span>
            <span className="font-label text-[0.65rem] uppercase tracking-[0.2em] text-on-surface-variant sm:text-xs sm:tracking-[0.24em]">
              Available for freelance
            </span>
          </div>

          <h1 className="hero-reveal font-headline text-[clamp(2.25rem,7vw,6rem)] font-bold leading-[1.08] tracking-[-0.055em] drop-shadow-xl sm:text-6xl md:text-8xl">
            Hi, I&apos;m <span className="text-gradient">Avinash</span>
          </h1>
          <p className="hero-reveal mt-5 max-w-2xl text-base leading-relaxed text-white drop-shadow-md sm:mt-6 sm:text-lg sm:leading-8 md:text-2xl md:leading-10">
            I build full-stack apps, AI pipelines, and n8n automations that help businesses ship faster and cut manual
            work by <span className="text-gradient font-bold">20+ hours a week.</span>
          </p>
          <div className="hero-reveal mt-8 flex w-full max-w-xl flex-col gap-3 drop-shadow-lg sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
            <a
              href="#projects"
              className="btn-primary w-full rounded-full px-8 py-3.5 text-center font-headline text-sm font-bold transition hover:-translate-y-1 sm:w-auto sm:px-9 sm:py-4 sm:text-base"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="btn-ghost w-full rounded-full px-8 py-3.5 text-center font-headline text-sm font-bold transition hover:-translate-y-1 sm:w-auto sm:px-9 sm:py-4 sm:text-base"
            >
              Let&apos;s Chat
            </a>
            <a
              href="/resume.pdf"
              download
              className="btn-ghost flex w-full items-center justify-center gap-2 rounded-full px-8 py-3.5 text-center font-headline text-sm font-bold transition hover:-translate-y-1 sm:w-auto sm:px-9 sm:py-4 sm:text-base"
            >
              Resume
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 z-10 -translate-x-1/2 text-primary-container sm:bottom-10 md:bottom-12"
        aria-label="Scroll to about"
      >
        <span className="scroll-cue inline-flex">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </span>
      </a>
    </section>
  );
}
