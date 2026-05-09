"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { projects } from "../data/portfolioData";

function ProjectCard({ project, onClick }: { project: any, onClick: (project: any) => void }) {
  return (
    <div
      onClick={() => onClick(project)}
      className="group relative flex h-[min(20rem,52vw)] w-[min(100%,calc(100vw-2rem))] max-w-[22rem] shrink-0 cursor-pointer items-end overflow-hidden rounded-2xl border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-transform duration-500 hover:scale-[1.03] hover:border-cyan-400/30 hover:shadow-[0_0_40px_rgba(0,255,240,0.15)] sm:h-[280px] sm:max-w-[26rem] md:h-[320px] md:w-[480px] md:max-w-none"
    >
      {/* Full Card Background Image/Gradient */}
      <div className={`absolute inset-0 bg-slate-900`}>
        {project.image ? (
          <img src={project.image} alt={project.title} className="h-full w-full object-cover opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
        ) : (
          <div className={`absolute inset-0 bg-gradient-to-br ${project.visual || "from-cyan-400/30 via-teal-300/10 to-slate-900"}`} />
        )}
        <div className="absolute inset-5 rounded-lg border border-white/5 bg-background/30 transition-colors duration-500 group-hover:bg-background/10" />
      </div>

      {/* Dark Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#090c14] via-[#090c14]/40 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />

      {/* Content: Just the Title */}
      <h3 className="relative z-10 w-full p-5 font-headline text-xl font-bold tracking-wide text-white drop-shadow-lg transition-transform duration-500 group-hover:translate-x-2 sm:p-8 sm:text-3xl">
        {project.title}
      </h3>
    </div>
  );
}

export default function ProjectsSection() {
  // Track mouse X/Y and map to rotateX/rotateY values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-300, 300], [20, 5]);
  const rotateY = useTransform(mouseX, [-300, 300], [-8, 8]);
  
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const openModal = (project: any) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedProject]);

  // Duplicate items heavily to ensure smooth horizontal infinite scrolling
  const rowItems = [...projects, ...projects, ...projects]; // reduced duplicates slightly for performance

  return (
    <>
      <section id="projects" className="section-shell overflow-hidden py-24">
        <div className="reveal mb-16 relative z-20">
          <span className="section-label">Featured Work</span>
          <h2 className="mt-4 font-headline text-3xl font-bold tracking-[-0.04em] sm:text-4xl md:text-6xl">Selected Projects</h2>
        </div>

        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes bento-scroll-left {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          @keyframes bento-scroll-right {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0); }
          }
          .animate-bento-left {
            animation: bento-scroll-left linear infinite;
          }
          .animate-bento-right {
            animation: bento-scroll-right linear infinite;
          }
        `}} />

        {/* Interactive Horizontal Grid Container */}
        <div
          className="relative mx-auto flex w-full max-w-[1400px] items-center justify-center py-10"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)"
          }}
        >
          <motion.div
            style={{
              rotateX,
              rotateY,
              rotateZ: -1,
              transformPerspective: 1200,
            }}
            className="flex w-full flex-col gap-8"
          >
            {/* Row 1 (Scroll Left, Very Slow 140s) */}
            <div className="animate-bento-left flex w-max flex-row gap-8" style={{ animationDuration: "140s" }}>
              {[...rowItems, ...rowItems].map((p, i) => (
                <ProjectCard key={`r1-${i}`} project={p} onClick={openModal} />
              ))}
            </div>

            {/* Row 2 (Scroll Right, Very Slow 160s) */}
            <div className="animate-bento-right flex w-max flex-row gap-8" style={{ animationDuration: "160s" }}>
              {[...rowItems, ...rowItems].map((p, i) => (
                <ProjectCard key={`r2-${i}`} project={p} onClick={openModal} />
              ))}
            </div>
          </motion.div>
        </div>

        <div className="reveal mt-16 text-center relative z-20">
          <a
            href="#contact"
            className="btn-ghost rounded-full px-10 py-4 font-headline font-bold transition hover:-translate-y-1"
          >
            Start a Project
          </a>
        </div>
      </section>

      {/* Modal: portaled to document.body so it stacks above the navbar (main is z-10) */}
      {selectedProject &&
        createPortal(
          <div
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-md"
            onClick={closeModal}
            role="presentation"
          >
            <div
              className="relative flex h-[min(100dvh,100%)] w-full max-h-[100dvh] flex-col overflow-hidden bg-[#090c14] shadow-2xl md:mx-auto md:my-auto md:h-[min(92dvh,900px)] md:max-w-[min(96vw,1200px)] md:rounded-xl md:border md:border-white/10"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-preview-title"
            >
              <div className="relative z-[1] flex shrink-0 items-center justify-between border-b border-white/10 bg-[#0d111d] px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))] md:px-6 md:py-4">
                <h3 id="project-preview-title" className="pr-3 text-lg font-bold text-white md:text-xl">
                  {selectedProject.title}
                </h3>
                <button
                  type="button"
                  onClick={closeModal}
                  className="shrink-0 rounded-full p-2 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                  aria-label="Close preview"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>

              <div className="relative min-h-0 flex-1 bg-black/50">
                {selectedProject.type === "html" ? (
                  <iframe
                    src={selectedProject.htmlPath}
                    className="h-full min-h-[50dvh] w-full bg-white md:min-h-0"
                    title={selectedProject.title}
                  />
                ) : (
                  <div className="flex h-full min-h-[50dvh] w-full items-center justify-center overflow-auto p-6 md:min-h-0 md:p-8">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="max-h-full max-w-full object-contain rounded-xl"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
