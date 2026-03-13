"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const words = sectionRef.current?.querySelectorAll(".about-word");
      if (!words) return;

      gsap.set(words, { opacity: 0.1 });

      gsap.to(words, {
        opacity: 1,
        stagger: 0.04,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          end: "center 40%",
          scrub: 1,
        },
      });

      const label = sectionRef.current?.querySelector(".about-label");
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

      const line = sectionRef.current?.querySelector(".about-line");
      if (line) {
        gsap.from(line, {
          scaleX: 0,
          duration: 1.2,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
          },
        });
      }
    },
    { scope: sectionRef }
  );

  const text =
    "I'm a senior software developer who thrives at the intersection of design and engineering. With a focus on motion, performance, and detail — I build digital products that are not only performant and reliable, but also a joy to interact with.";

  const words = text.split(" ");

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-32 md:py-44 lg:py-56 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-6 mb-14">
          <p className="about-label font-mono text-xs uppercase tracking-[0.3em] text-muted shrink-0">
            Myself
          </p>
          <div className="about-line h-px bg-border flex-1 origin-left" />
        </div>

        <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold tracking-tight leading-[1.15]">
          {words.map((word, i) => (
            <span key={i} className="about-word inline-block mr-[0.3em]">
              {word}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
