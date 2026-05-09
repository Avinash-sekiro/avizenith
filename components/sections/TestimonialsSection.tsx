import { testimonials } from "../data/portfolioData";

export default function TestimonialsSection() {
  return (
    <section className="section-shell py-24">
      <div className="reveal mb-16 text-center">
        <span className="section-label">Client Results</span>
        <h2 className="mt-4 font-headline text-4xl font-bold tracking-[-0.04em] md:text-5xl">What Clients Say</h2>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <div key={t.name} className="reveal glass flex flex-col justify-between rounded-2xl p-8">
            <div
              className="mb-6 font-headline text-6xl leading-none text-primary-container/30"
              aria-hidden="true"
            >
              &ldquo;
            </div>
            <p className="flex-1 text-base leading-7 text-on-surface-variant">{t.quote}</p>
            <div className="mt-8 border-t border-white/10 pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-container/20 font-headline text-sm font-bold text-primary-container">
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <div>
                  <div className="font-headline text-sm font-bold text-white">{t.name}</div>
                  <div className="font-label text-xs text-on-surface-variant">{t.role}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
