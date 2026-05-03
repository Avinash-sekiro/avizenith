import { stack } from "../data/portfolioData";

export default function StackSection() {
  return (
    <section className="overflow-hidden py-20">
      <div className="section-shell mb-10">
        <span className="section-label">Tools and Technologies</span>
      </div>
      <div className="flex w-max gap-5 marquee-track">
        {[...stack, ...stack].map((item, index) => (
          <div key={`${item}-${index}`} className="glass flex items-center gap-4 rounded-xl px-8 py-4">
            <span className="h-3 w-3 rounded-full bg-secondary-container shadow-[0_0_20px_rgba(0,255,240,0.35)]" />
            <span className="font-headline font-bold uppercase tracking-[0.1em]">{item}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
