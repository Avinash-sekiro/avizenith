import herosec from "../assets/images/heroosec.jpeg";

export default function AboutSection() {
  return (
    <section id="about" className="section-shell grid gap-16 py-24 md:grid-cols-12 md:items-center">
      {/* Left Column: Portrait / Image */}
      <div className="reveal md:col-span-4">
        <div className="glass group relative aspect-[4/5] w-full overflow-hidden rounded-xl">
        <img src={herosec.src} alt="Hero" className="h-full w-full object-cover" />
          <div className="absolute bottom-6 left-0 w-full text-center">
          </div>
        </div>
      </div>

      {/* Right Column: Text Content and Icons */}
      <div className="reveal md:col-span-7 md:pl-10">
        <h2 className="font-headline text-5xl font-extrabold tracking-tight text-white md:text-7xl">
          ABOUT ME
        </h2>
        <h3 className="mt-5 font-headline text-sm font-bold uppercase tracking-[0.2em] text-primary-container md:text-base">
          AVINASH - FULL-STACK ARCHITECT
        </h3>
        
        <p className="mt-8 text-lg leading-relaxed text-on-surface-variant">
          I bridge complex backend logic with intuitive interfaces. Whether it is a high-performance web app, an AI
          assistant, or a custom n8n workflow, the focus stays on speed, security, scalability, and a premium product
          feel.
        </p>
        <p className="mt-5 text-lg leading-relaxed text-on-surface-variant">
          Passionate about crafting seamless user experiences and robust architectures. I thrive on translating intricate
          problems into elegant, scalable digital solutions.
        </p>

        {/* Social icons: decorative only (not linked) */}
        <div className="mt-12 flex items-center gap-7 text-on-surface-variant" aria-hidden="true">
          <span className="pointer-events-none inline-flex">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </span>
          <span className="pointer-events-none inline-flex">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </span>
          <span className="pointer-events-none inline-flex">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
            </svg>
          </span>
        </div>
      </div>
    </section>
  );
}
