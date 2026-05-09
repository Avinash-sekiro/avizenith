import { processSteps } from "../data/portfolioData";

export default function ProcessSection() {
  return (
    <section id="process" className="section-shell py-24">
      <div className="reveal mb-16 text-center">
        <span className="section-label">How I Work</span>
        <h2 className="mt-4 font-headline text-4xl font-bold tracking-[-0.04em] md:text-5xl">
          The Digital Astral Blueprint
        </h2>
      </div>
      <div className="relative grid gap-6 md:grid-cols-5">
        <div className="absolute left-0 top-10 hidden w-full border-t border-dashed border-white/10 md:block" />
        {processSteps.map(([step, title, body]) => (
          <div key={title} className="reveal relative z-10 text-center">
            <div className="glass mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full font-headline text-lg font-bold text-primary-container transition hover:scale-110 hover:bg-primary-container hover:text-on-primary-container">
              {step}
            </div>
            <h3 className="font-headline font-bold">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-on-surface-variant">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
