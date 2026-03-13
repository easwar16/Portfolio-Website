"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { services } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const label = sectionRef.current?.querySelector(".services-label");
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

      const heading = sectionRef.current?.querySelector(".services-heading");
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

      const cards = sectionRef.current?.querySelectorAll(".service-card");
      if (cards) {
        cards.forEach((card, i) => {
          gsap.from(card, {
            y: 60,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
            },
          });
        });
      }

      const borders =
        sectionRef.current?.querySelectorAll(".service-border");
      if (borders) {
        borders.forEach((border, i) => {
          gsap.from(border, {
            scaleX: 0,
            duration: 1.2,
            delay: i * 0.1,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: border,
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
      id="services"
      className="py-24 md:py-32 lg:py-40 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-6 mb-4">
          <p className="services-label font-mono text-xs uppercase tracking-[0.3em] text-muted shrink-0">
            What I Do
          </p>
          <div className="h-px bg-border flex-1 origin-left" />
        </div>
        <h2 className="services-heading text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-20">
          Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="service-card group py-8 md:px-8 first:md:pl-0 last:md:pr-0"
            >
              <div className="service-border h-px bg-border mb-8 origin-left" />
              <div className="flex items-baseline gap-3 mb-6">
                <span className="font-mono text-xs text-muted/50">
                  0{i + 1}
                </span>
                <h3 className="text-xl md:text-2xl font-semibold tracking-tight">
                  {service.title}
                </h3>
              </div>
              <p className="text-muted text-sm leading-relaxed mb-8">
                {service.description}
              </p>
              <ul className="space-y-2.5">
                {service.skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-sm text-accent/80 flex items-center gap-3"
                  >
                    <span className="w-1 h-1 rounded-full bg-muted/50" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
