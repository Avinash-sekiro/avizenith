export default function AvailabilitySection() {
  return (
    <section className="section-shell py-20">
      <div className="reveal glass rounded-3xl p-6 text-center sm:p-10 md:p-16">
        <div className="mb-4 inline-flex max-w-[calc(100%-0.5rem)] flex-wrap items-center justify-center gap-2 rounded-full glass px-3 py-2 sm:gap-3 sm:px-4">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary-container opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-secondary-container" />
          </span>
          <span className="font-label text-xs uppercase tracking-[0.24em] text-on-surface-variant">
            Open for work — Q3 2026
          </span>
        </div>
        <h2 className="mt-6 font-headline text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
          Let&apos;s Build Something <span className="text-gradient">Exceptional</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-on-surface-variant">
          Currently accepting 2–3 new projects for Q3 2026. Typical engagement: 4–12 weeks — full-stack builds,
          automations, and AI integrations tailored to your workflow.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#contact"
            className="btn-primary rounded-full px-10 py-4 font-headline font-bold transition hover:-translate-y-1"
          >
            Start a Project
          </a>
          <a
            href="/resume.pdf"
            download
            className="btn-ghost rounded-full px-10 py-4 font-headline font-bold transition hover:-translate-y-1"
          >
            Download Resume
          </a>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-white/10 pt-10 sm:grid-cols-3 sm:gap-6">
          {[
            ["4–12 weeks", "Typical timeline"],
            ["2–3 spots", "Available now"],
            ["50+ delivered", "Past projects"],
          ].map(([val, label]) => (
            <div key={label}>
              <div className="text-gradient font-headline text-xl font-extrabold sm:text-2xl">{val}</div>
              <div className="mt-1 font-label text-xs uppercase tracking-[0.15em] text-on-surface-variant">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
