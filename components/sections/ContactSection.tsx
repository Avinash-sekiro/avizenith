"use client";

import { useEffect, useState } from "react";
import { socialLinks } from "../data/portfolioData";

const CONTACT_EMAIL = "avizenith.dev@gmail.com";
const FORMSUBMIT_ACTION = `https://formsubmit.co/${encodeURIComponent(CONTACT_EMAIL)}`;

export default function ContactSection() {
  const [nextUrl, setNextUrl] = useState("");

  useEffect(() => {
    setNextUrl(`${window.location.origin}${window.location.pathname}#contact`);
  }, []);

  return (
    <section id="contact" className="section-shell grid gap-12 py-24 md:grid-cols-2">
      <div className="reveal">
        <span className="section-label">Contact</span>
          <h2 className="mt-4 font-headline text-3xl font-bold tracking-[-0.05em] sm:text-5xl md:text-6xl">
          Have a Project in Mind?
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-8 text-on-surface-variant">
          I&apos;m currently taking on select projects and full-time opportunities. Drop a message and let&apos;s build
          something exceptional.
        </p>
        <div className="mt-10 space-y-5">
          <a href={`mailto:${CONTACT_EMAIL}`} className="group flex items-center gap-4">
            <span className="glass flex h-12 w-12 items-center justify-center rounded-full text-primary-container transition group-hover:scale-110">
              @
            </span>
            <span className="font-headline text-lg">{CONTACT_EMAIL}</span>
          </a>
          <div className="flex gap-4">
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-full px-5 py-3 font-label text-xs uppercase tracking-[0.18em] text-on-surface-variant transition hover:border-primary-container/40 hover:text-primary-container"
            >
              LinkedIn
            </a>
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-full px-5 py-3 font-label text-xs uppercase tracking-[0.18em] text-on-surface-variant transition hover:border-primary-container/40 hover:text-primary-container"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>

      <form
        action={FORMSUBMIT_ACTION}
        method="POST"
        encType="multipart/form-data"
        className="reveal glass space-y-5 rounded-xl p-5 sm:p-6 md:p-10"
      >
        {nextUrl ? <input type="hidden" name="_next" value={nextUrl} /> : null}
        <input type="hidden" name="_subject" value="Portfolio contact form" />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_captcha" value="false" />
        <input type="text" name="_honey" className="absolute -left-[9999px] h-0 w-0 opacity-0" tabIndex={-1} autoComplete="off" aria-hidden="true" />

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="space-y-2">
            <span className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant">Name</span>
            <input
              name="name"
              required
              className="w-full rounded-lg border border-white/5 bg-surface-container-lowest p-4 outline-none transition focus:border-primary-container focus:ring-2 focus:ring-primary-container/30"
              placeholder="John Doe"
            />
          </label>
          <label className="space-y-2">
            <span className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant">Email</span>
            <input
              name="email"
              required
              type="email"
              className="w-full rounded-lg border border-white/5 bg-surface-container-lowest p-4 outline-none transition focus:border-primary-container focus:ring-2 focus:ring-primary-container/30"
              placeholder="john@example.com"
            />
          </label>
        </div>
        <label className="block space-y-2">
          <span className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant">Project Type</span>
          <select
            name="project_type"
            className="w-full rounded-lg border border-white/5 bg-surface-container-lowest p-4 text-on-surface-variant outline-none transition focus:border-primary-container focus:ring-2 focus:ring-primary-container/30"
          >
            <option>Web Development</option>
            <option>n8n Automation</option>
            <option>AI Integration</option>
            <option>Mobile App</option>
          </select>
        </label>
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
        <label className="block space-y-2">
          <span className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant">Message</span>
          <textarea
            name="message"
            required
            className="min-h-36 w-full resize-none rounded-lg border border-white/5 bg-surface-container-lowest p-4 outline-none transition focus:border-primary-container focus:ring-2 focus:ring-primary-container/30"
            placeholder="Tell me about your project..."
          />
        </label>
        <label className="block space-y-2">
          <span className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant">Image (optional)</span>
          <input
            type="file"
            name="attachment"
            accept="image/*"
            className="w-full cursor-pointer rounded-lg border border-white/5 bg-surface-container-lowest p-3 text-sm text-on-surface-variant file:mr-4 file:rounded-md file:border-0 file:bg-primary-container file:px-4 file:py-2 file:font-label file:text-xs file:uppercase file:tracking-wider file:text-on-primary-container"
          />
        </label>
        <button className="btn-primary w-full rounded-full py-4 font-headline font-bold transition hover:-translate-y-1" type="submit">
          Send Message
        </button>
      </form>
    </section>
  );
}
