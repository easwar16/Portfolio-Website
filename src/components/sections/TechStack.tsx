"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import { techStack } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function TechStack() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const label = sectionRef.current?.querySelector(".tech-label");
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

      const heading = sectionRef.current?.querySelector(".tech-heading");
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

      const items = sectionRef.current?.querySelectorAll(".tech-item");
      if (items) {
        gsap.from(items, {
          scale: 0.8,
          opacity: 0,
          duration: 0.6,
          stagger: 0.03,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: items[0],
            start: "top 90%",
          },
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="py-24 md:py-32 lg:py-40 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-6 mb-4">
          <p className="tech-label font-mono text-xs uppercase tracking-[0.3em] text-muted shrink-0">
            Technologies
          </p>
          <div className="h-px bg-border flex-1 origin-left" />
        </div>
        <h2 className="tech-heading text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-20">
          Professional at
        </h2>

        <div className="flex flex-wrap gap-3 md:gap-4">
          {techStack.map((tech) => (
            <motion.div
              key={tech.name}
              className="tech-item px-5 py-3 rounded-full bg-card border border-border text-sm md:text-base font-medium text-accent cursor-default"
              whileHover={{
                y: -4,
                scale: 1.05,
                borderColor: "var(--muted)",
              }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 15,
              }}
            >
              {tech.name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
