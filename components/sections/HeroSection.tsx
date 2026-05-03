import backBg from "../assets/back2.png";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden px-4 pb-16 pt-20 text-left">
      {/* back2.png: covers this section only */}
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[#090c14]"
        style={{
          backgroundImage: `url(${backBg.src})`,
          backgroundSize: "100% auto",
          backgroundPosition: "top center",
          backgroundRepeat: "no-repeat"
        }}
      />

      <div className="relative z-10 w-full max-w-[55%]">
        <div className="hero-reveal glass mb-7 inline-flex items-center gap-3 rounded-full px-4 py-2">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary-container opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-secondary-container" />
          </span>
          <span className="font-label text-xs uppercase tracking-[0.24em] text-on-surface-variant">
            Available for freelance
          </span>
        </div>

        <h1 className="hero-reveal font-headline text-5xl font-bold tracking-[-0.055em] drop-shadow-xl sm:text-6xl md:text-8xl">
          Hi, I&apos;m <span className="text-gradient">Avinash</span>
        </h1>
        <p className="hero-reveal mt-6 max-w-xl text-lg leading-8 text-white drop-shadow-md md:text-2xl md:leading-10">
          Crafting high-precision digital experiences through full-stack development, AI architectures, and seamless
          automation.
        </p>
        <div className="hero-reveal mt-10 flex flex-col gap-4 drop-shadow-lg sm:flex-row">
          <a
            href="#projects"
            className="btn-primary rounded-full px-9 py-4 text-center font-headline font-bold transition hover:-translate-y-1"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="btn-ghost rounded-full px-9 py-4 text-center font-headline font-bold transition hover:-translate-y-1"
          >
            Let&apos;s Chat
          </a>
        </div>
      </div>

      <a
        href="#about"
        className="scroll-cue absolute bottom-12 left-1/2 -translate-x-1/2 font-headline text-3xl text-primary-container"
        aria-label="Scroll to about"
      >
        v
      </a>
    </section>
  );
}
