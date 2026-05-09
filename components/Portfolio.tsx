"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import back3Bg from "./assets/back3.png";

import Navbar from "./Navbar";
import Footer from "./Footer";
import HeroSection from "./sections/HeroSection";
// import StatsSection from "./sections/StatsSection"; // Stats strip — enable when ready
import AboutSection from "./sections/AboutSection";
import ServicesSection from "./sections/ServicesSection";
import ProjectsSection from "./sections/ProjectsSection";
// import TestimonialsSection from "./sections/TestimonialsSection"; // “What Clients Say” — enable when ready
import ProcessSection from "./sections/ProcessSection";
import AvailabilitySection from "./sections/AvailabilitySection";
import StackSection from "./sections/StackSection";
import ContactSection from "./sections/ContactSection";

export default function Portfolio() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.from(".hero-reveal", {
        y: 34,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.12
      });

      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.from(element, {
          y: 44,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 84%"
          }
        });
      });

      gsap.utils.toArray<HTMLElement>(".parallax").forEach((element) => {
        const depth = Number(element.dataset.depth ?? 18);
        gsap.to(element, {
          yPercent: depth,
          ease: "none",
          scrollTrigger: {
            trigger: element.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
      });

      gsap.to(".nav-shell", {
        backdropFilter: "blur(12px)",
        backgroundColor: "rgba(0, 0, 0, 0.1)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
        scrollTrigger: {
          start: 40,
          end: 220,
          scrub: true
        }
      });

      gsap.to(".back3-bg", {
        y: "20vh",
        ease: "none",
        scrollTrigger: {
          trigger: ".sections-wrapper",
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative overflow-x-hidden text-on-surface">
      {/* Top gradient mask */}
      <div className="pointer-events-none fixed left-0 top-0 z-40 h-32 w-full bg-gradient-to-b from-background via-background/80 to-transparent" />

      <Navbar />

      <main className="relative z-10">
        {/* Hero: back2.png background is scoped inside HeroSection */}
        <HeroSection />

        {/* Global back3 parallax background for all non-hero sections */}
        <div
          className="back3-bg pointer-events-none fixed left-0 top-[-10vh] z-[-1] h-[120vh] w-full bg-[#090c14]"
          style={{
            backgroundImage: `url(${back3Bg.src})`,
            backgroundSize: "cover",
            backgroundPosition: "top center",
            backgroundRepeat: "no-repeat"
          }}
        />

        {/* All other sections */}
        <div className="sections-wrapper relative z-10">
          {/* <StatsSection /> */}
          <AboutSection />
          <ServicesSection />
          <ProjectsSection />
          {/* <TestimonialsSection /> */}
          <ProcessSection />
          <AvailabilitySection />
          <StackSection />
          <ContactSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}
