"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projects } from "@/lib/data";
import ProjectCard from "@/components/ui/ProjectCard";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const label = sectionRef.current?.querySelector(".projects-label");
      if (label) {
        gsap.from(label, {
          x: -30,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
          },
        });
      }

      const heading = sectionRef.current?.querySelector(".projects-heading");
      if (heading) {
        gsap.from(heading, {
          y: 60,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        });
      }

      const line = sectionRef.current?.querySelector(".projects-line");
      if (line) {
        gsap.from(line, {
          scaleX: 0,
          duration: 1.2,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        });
      }

      const cards = sectionRef.current?.querySelectorAll(".project-card");
      if (cards) {
        cards.forEach((card) => {
          gsap.from(card, {
            y: 80,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
            },
          });
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="work"
      className="py-24 md:py-32 lg:py-40 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-6 mb-4">
          <p className="projects-label font-mono text-xs uppercase tracking-[0.3em] text-muted shrink-0">
            Selected Work
          </p>
          <div className="projects-line h-px bg-border flex-1 origin-left" />
        </div>
        <h2 className="projects-heading text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-20">
          Work&apos;25
        </h2>

        <div className="space-y-16 md:space-y-24">
          {projects.map((project, index) => (
            <div key={project.title} className="project-card">
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
