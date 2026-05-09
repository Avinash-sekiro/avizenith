# Avizenith Portfolio — Full Change Brief
> Hand this entire file to your AI coding assistant. All context, code snippets, and instructions are self-contained.

---

## Project context

- Framework: Next.js 14 + TypeScript + Tailwind CSS v4
- Design system: dark theme, `#10131b` background, `#00d2ff` / `#00fff0` cyan gradient accent
- Font pair: Space Grotesk (headline) + Inter (body)
- Main data file: `components/data/portfolioData.ts`
- Main sections are in `components/sections/`

---

## CHANGE 1 — Fix broken social links in AboutSection

**File:** `components/sections/AboutSection.tsx`

The three social icon `<span>` elements currently have `pointer-events-none` and `aria-hidden="true"`. Replace them with real anchor tags.

```tsx
{/* Replace the existing social icons div with this */}
<div className="mt-12 flex items-center gap-7 text-on-surface-variant">
  <a
    href="https://instagram.com/YOUR_HANDLE"
    target="_blank"
    rel="noopener noreferrer"
    className="transition hover:text-primary-container"
    aria-label="Instagram"
  >
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  </a>
  <a
    href="https://linkedin.com/in/YOUR_HANDLE"
    target="_blank"
    rel="noopener noreferrer"
    className="transition hover:text-primary-container"
    aria-label="LinkedIn"
  >
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
      <rect x="2" y="9" width="4" height="12"></rect>
      <circle cx="4" cy="4" r="2"></circle>
    </svg>
  </a>
  <a
    href="https://github.com/YOUR_HANDLE"
    target="_blank"
    rel="noopener noreferrer"
    className="transition hover:text-primary-container"
    aria-label="GitHub"
  >
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
    </svg>
  </a>
</div>
```

**Also add a Resume download button** below the social icons:
```tsx
<a
  href="/resume.pdf"
  download
  className="mt-8 inline-flex items-center gap-2 btn-ghost rounded-full px-7 py-3 font-headline text-sm font-bold transition hover:-translate-y-1"
>
  Download Resume
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
  </svg>
</a>
```

Place your resume PDF at `public/resume.pdf`.

---

## CHANGE 2 — Fix broken contact social links

**File:** `components/sections/ContactSection.tsx`

Find the two dead `<span>` elements for LinkedIn and GitHub and replace with real links:

```tsx
{/* Replace the existing span elements with this */}
<div className="flex gap-4">
  <a
    href="https://linkedin.com/in/YOUR_HANDLE"
    target="_blank"
    rel="noopener noreferrer"
    className="glass rounded-full px-5 py-3 font-label text-xs uppercase tracking-[0.18em] text-on-surface-variant transition hover:text-primary-container hover:border-primary-container/40"
  >
    LinkedIn
  </a>
  <a
    href="https://github.com/YOUR_HANDLE"
    target="_blank"
    rel="noopener noreferrer"
    className="glass rounded-full px-5 py-3 font-label text-xs uppercase tracking-[0.18em] text-on-surface-variant transition hover:text-primary-container hover:border-primary-container/40"
  >
    GitHub
  </a>
</div>
```

---

## CHANGE 3 — Update Hero tagline and add Resume CTA

**File:** `components/sections/HeroSection.tsx`

**3a. Replace the tagline `<p>` text:**
```tsx
{/* Replace existing <p> tagline with: */}
<p className="hero-reveal mt-6 max-w-xl text-lg leading-8 text-white drop-shadow-md md:text-2xl md:leading-10">
  I build full-stack apps, AI pipelines, and n8n automations that help businesses ship faster and cut manual work by{" "}
  <span className="text-gradient font-bold">20+ hours a week.</span>
</p>
```

**3b. Add a third CTA button (Resume download) to the button row:**
```tsx
{/* Add this third button inside the existing flex div after "Let's Chat" */}
<a
  href="/resume.pdf"
  download
  className="btn-ghost rounded-full px-9 py-4 text-center font-headline font-bold transition hover:-translate-y-1 flex items-center gap-2"
>
  Resume
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
  </svg>
</a>
```

**3c. Replace the ugly "v" scroll cue** with a proper animated chevron:
```tsx
{/* Replace the existing <a> scroll cue with: */}
<a
  href="#about"
  className="scroll-cue absolute bottom-12 left-1/2 -translate-x-1/2 text-primary-container"
  aria-label="Scroll to about"
>
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
</a>
```

---

## CHANGE 4 — Add "Services" to the Navbar

**File:** `components/Navbar.tsx`

```tsx
const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },   // ADD THIS LINE
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;
```

---

## CHANGE 5 — Update About bio text

**File:** `components/sections/AboutSection.tsx`

Replace both `<p>` body paragraphs with:

```tsx
<p className="mt-8 text-lg leading-relaxed text-on-surface-variant">
  I&apos;m a full-stack developer and automation engineer based in Bengaluru. I&apos;ve shipped 50+ projects — from AI-powered research tools for medical labs to n8n pipelines that replaced entire operations teams.
</p>
<p className="mt-5 text-lg leading-relaxed text-on-surface-variant">
  My edge: I think in systems. I don&apos;t just build what you ask for — I map what you actually need, then build the version that scales.
</p>
```

---

## CHANGE 6 — Create StatsSection component (NEW)

**Create new file:** `components/sections/StatsSection.tsx`

The data already exists in `portfolioData.ts` as `stats`. Create this component:

```tsx
import { stats } from "../data/portfolioData";

const extraStat: [string, string] = ["3+", "Years Experience"];
const allStats = [...stats, extraStat];

export default function StatsSection() {
  return (
    <section className="section-shell py-16">
      <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {allStats.map(([number, label]) => (
          <div
            key={label}
            className="reveal glass rounded-2xl p-6 text-center"
          >
            <div className="text-gradient font-headline text-4xl font-extrabold tracking-tight md:text-5xl">
              {number}
            </div>
            <div className="mt-2 font-label text-xs uppercase tracking-[0.18em] text-on-surface-variant">
              {label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
```

---

## CHANGE 7 — Create TestimonialsSection component (NEW)

**Create new file:** `components/sections/TestimonialsSection.tsx`

The data already exists in `portfolioData.ts` as `testimonials`. Create this component:

```tsx
import { testimonials } from "../data/portfolioData";

export default function TestimonialsSection() {
  return (
    <section className="section-shell py-24">
      <div className="reveal mb-16 text-center">
        <span className="section-label">Client Results</span>
        <h2 className="mt-4 font-headline text-4xl font-bold tracking-[-0.04em] md:text-5xl">
          What Clients Say
        </h2>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <div key={t.name} className="reveal glass flex flex-col justify-between rounded-2xl p-8">
            {/* Quote mark */}
            <div
              className="mb-6 font-headline text-6xl leading-none text-primary-container/30"
              aria-hidden="true"
            >
              &ldquo;
            </div>
            <p className="flex-1 text-base leading-7 text-on-surface-variant">
              {t.quote}
            </p>
            <div className="mt-8 border-t border-white/10 pt-6">
              {/* Avatar initials */}
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-container/20 font-headline text-sm font-bold text-primary-container">
                  {t.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <div className="font-headline text-sm font-bold text-white">
                    {t.name}
                  </div>
                  <div className="font-label text-xs text-on-surface-variant">
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
```

---

## CHANGE 8 — Create AvailabilitySection component (NEW)

**Create new file:** `components/sections/AvailabilitySection.tsx`

```tsx
export default function AvailabilitySection() {
  return (
    <section className="section-shell py-20">
      <div className="reveal glass rounded-3xl p-10 md:p-16 text-center">
        <div className="mb-4 inline-flex items-center gap-3 rounded-full glass px-4 py-2">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary-container opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-secondary-container" />
          </span>
          <span className="font-label text-xs uppercase tracking-[0.24em] text-on-surface-variant">
            Open for work — Q3 2026
          </span>
        </div>
        <h2 className="mt-6 font-headline text-4xl font-bold tracking-[-0.04em] text-white md:text-5xl">
          Let&apos;s Build Something{" "}
          <span className="text-gradient">Exceptional</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-on-surface-variant">
          Currently accepting 2–3 new projects for Q3 2026. Typical engagement: 4–12 weeks. Starting from ₹25,000 for automation scopes, ₹60,000 for full-stack builds.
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
        {/* Quick stats row */}
        <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-10">
          {[
            ["4–12 weeks", "Typical timeline"],
            ["2–3 spots", "Available now"],
            ["50+ delivered", "Past projects"],
          ].map(([val, label]) => (
            <div key={label}>
              <div className="text-gradient font-headline text-2xl font-extrabold">{val}</div>
              <div className="mt-1 font-label text-xs uppercase tracking-[0.15em] text-on-surface-variant">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

---

## CHANGE 9 — Update portfolioData.ts: add outcome bullets to services

**File:** `components/data/portfolioData.ts`

Replace the `services` array with this expanded version:

```ts
export const services = [
  {
    icon: "</>",
    title: "Full-Stack Development",
    body: "Performance-focused web applications with clean architecture, fast interfaces, and SEO-ready foundations.",
    bullets: [
      "SEO-optimised, sub-2s load time",
      "CI/CD + deploy pipeline included",
      "Auth, payments, CMS-ready",
    ],
    action: "Get a Quote →"
  },
  {
    icon: "AI",
    title: "AI Integrations",
    body: "LLM-powered features for content, research, data extraction, support flows, and intelligent internal tooling.",
    bullets: [
      "RAG + vector search pipelines",
      "Custom LLM fine-tuning",
      "Structured output + guardrails",
    ],
    action: "Book a Call →"
  },
  {
    icon: "AP",
    title: "Android Development",
    body: "Native-feeling mobile experiences that pair device capability with stable product logic and crisp UI systems.",
    bullets: [
      "Kotlin / Jetpack Compose",
      "Firebase + offline-first architecture",
      "Play Store submission included",
    ],
    action: "View App Portfolio →"
  },
  {
    icon: "N8",
    title: "n8n Automation",
    body: "Custom workflows that connect business apps, qualify leads, sync records, and remove repetitive manual work.",
    bullets: [
      "Avg 18 hrs/week saved per client",
      "CRM, email, Slack, Sheets sync",
      "Self-hosted or cloud deploy",
    ],
    action: "Audit My Workflow →"
  }
];
```

Then update `ServicesSection.tsx` to render the bullets inside each `AnimatedCard` or directly in the card body:

```tsx
{services.map((service) => (
  <div key={service.title} className="reveal relative h-full">
    <AnimatedCard
      title={service.title}
      description={service.body}
      icon={service.icon}
    />
    {/* Bullets below the card */}
    <ul className="mt-3 space-y-1 px-2">
      {service.bullets.map((b) => (
        <li key={b} className="flex items-start gap-2 text-sm text-on-surface-variant">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-container" />
          {b}
        </li>
      ))}
    </ul>
  </div>
))}
```

---

## CHANGE 10 — Wire up all new sections in Portfolio.tsx

**File:** `components/Portfolio.tsx`

Import and add the new sections in this order:

```tsx
import HeroSection from "./sections/HeroSection";
import StatsSection from "./sections/StatsSection";          // NEW
import AboutSection from "./sections/AboutSection";
import ServicesSection from "./sections/ServicesSection";
import ProjectsSection from "./sections/ProjectsSection";
import TestimonialsSection from "./sections/TestimonialsSection";  // NEW
import ProcessSection from "./sections/ProcessSection";
import AvailabilitySection from "./sections/AvailabilitySection";  // NEW
import StackSection from "./sections/StackSection";
import ContactSection from "./sections/ContactSection";

export default function Portfolio() {
  return (
    <main>
      <HeroSection />
      <StatsSection />          {/* NEW — below hero */}
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <TestimonialsSection />   {/* NEW — after projects */}
      <ProcessSection />
      <AvailabilitySection />   {/* NEW — before contact */}
      <StackSection />
      <ContactSection />
    </main>
  );
}
```

---

## CHANGE 11 — Add budget + timeline fields to Contact form

**File:** `components/sections/ContactSection.tsx`

Add these two fields inside the `<form>` after the existing `project_type` select:

```tsx
{/* Budget range field */}
<label className="block space-y-2">
  <span className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant">Budget Range</span>
  <select
    name="budget"
    className="w-full rounded-lg border border-white/5 bg-surface-container-lowest p-4 text-on-surface-variant outline-none transition focus:border-primary-container focus:ring-2 focus:ring-primary-container/30"
  >
    <option>Under ₹25,000</option>
    <option>₹25,000 – ₹60,000</option>
    <option>₹60,000 – ₹1,50,000</option>
    <option>₹1,50,000+</option>
    <option>Let's discuss</option>
  </select>
</label>

{/* Timeline field */}
<label className="block space-y-2">
  <span className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant">Timeline</span>
  <select
    name="timeline"
    className="w-full rounded-lg border border-white/5 bg-surface-container-lowest p-4 text-on-surface-variant outline-none transition focus:border-primary-container focus:ring-2 focus:ring-primary-container/30"
  >
    <option>ASAP</option>
    <option>Within 2 weeks</option>
    <option>Within a month</option>
    <option>Flexible</option>
  </select>
</label>
```

---

## CHANGE 12 — Update Footer

**File:** `components/Footer.tsx`

```tsx
export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 py-12">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <div className="font-headline text-lg font-bold">AVIZENITH</div>
          <p className="mt-1 font-label text-xs uppercase tracking-[0.25em] text-on-surface/45">
            Digital Precision Hub
          </p>
        </div>
        <nav className="flex flex-wrap gap-6">
          {["About", "Services", "Projects", "Process", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm text-on-surface/45 transition hover:text-white"
            >
              {item}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-5">
          <a href="https://github.com/YOUR_HANDLE" target="_blank" rel="noopener noreferrer" className="text-on-surface/45 transition hover:text-white text-sm">GitHub</a>
          <a href="https://linkedin.com/in/YOUR_HANDLE" target="_blank" rel="noopener noreferrer" className="text-on-surface/45 transition hover:text-white text-sm">LinkedIn</a>
          <a href="#" onClick={(e)=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})}} className="glass rounded-full p-2 text-on-surface/60 transition hover:text-white" aria-label="Back to top">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"/></svg>
          </a>
        </div>
      </div>
      <div className="mt-8 border-t border-white/5 pt-6 text-center">
        <p className="text-xs text-on-surface/30">Copyright 2026 AVIZENITH. All rights reserved.</p>
      </div>
    </footer>
  );
}
```

---

## REMEMBER — Things to fill in manually

1. Replace `YOUR_HANDLE` in all social links with your actual GitHub and LinkedIn usernames
2. Place your resume PDF at `public/resume.pdf`
3. Update the availability date in `AvailabilitySection.tsx` ("Q3 2026") if needed
4. Update pricing in `AvailabilitySection.tsx` to match your actual rates
5. Update Instagram handle if applicable

---

## Summary of files changed

| File | Action |
|------|--------|
| `components/sections/HeroSection.tsx` | Fix tagline, add Resume CTA, fix scroll cue |
| `components/sections/AboutSection.tsx` | Fix social links, new bio, add Resume button |
| `components/sections/ServicesSection.tsx` | Add outcome bullets |
| `components/sections/ContactSection.tsx` | Fix social links, add budget + timeline fields |
| `components/sections/StatsSection.tsx` | **CREATE NEW** |
| `components/sections/TestimonialsSection.tsx` | **CREATE NEW** |
| `components/sections/AvailabilitySection.tsx` | **CREATE NEW** |
| `components/Portfolio.tsx` | Wire up all 3 new sections in correct order |
| `components/Navbar.tsx` | Add Services link |
| `components/Footer.tsx` | Full footer upgrade |
| `components/data/portfolioData.ts` | Add bullets + new action labels to services |
| `public/resume.pdf` | **ADD YOUR RESUME HERE** |
