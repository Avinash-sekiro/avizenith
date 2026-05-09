import { stats } from "../data/portfolioData";

const extraStat: [string, string] = ["2+", "Years Experience"];
const allStats = [...stats, extraStat];

export default function StatsSection() {
  return (
    <section className="section-shell py-16">
      <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-4">
        {allStats.map(([number, label]) => (
          <div key={label} className="reveal glass rounded-2xl p-4 text-center sm:p-6">
            <div className="text-gradient font-headline text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">{number}</div>
            <div className="mt-2 font-label text-xs uppercase tracking-[0.18em] text-on-surface-variant">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
