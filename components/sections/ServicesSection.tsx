import { services } from "../data/portfolioData";
import AnimatedCard from "../AnimatedCard";

export default function ServicesSection() {
  return (
    <section id="services" className="py-24">
      <div className="section-shell">
        <div className="reveal mx-auto mb-14 max-w-2xl text-center">
          <span className="section-label">Services</span>
          <h2 className="mt-4 font-headline text-3xl font-bold tracking-[-0.04em] sm:text-4xl md:text-5xl">Core Capabilities</h2>
          <p className="mt-4 text-on-surface-variant">
            A modular stack for solving complex digital challenges across product and operations.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <div key={service.title} className="reveal relative h-full">
              <AnimatedCard
                title={service.title}
                description={service.body}
                icon={service.icon}
                listItems={service.bullets}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
