"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { motion, AnimatePresence } from "motion/react";

const rotatingWords = ["Design", "Code", "Build", "Ship"];

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: "power4.out" },
        delay: 0.3,
      });

      const lines = headingRef.current?.querySelectorAll(".hero-line-inner");
      if (lines) {
        gsap.set(lines, { yPercent: 120, opacity: 0 });
        tl.to(lines, {
          yPercent: 0,
          opacity: 1,
          duration: 1.4,
          stagger: 0.12,
        });
      }

      gsap.set(subtitleRef.current, { y: 40, opacity: 0 });
      tl.to(
        subtitleRef.current,
        { y: 0, opacity: 1, duration: 1 },
        "-=0.7"
      );

      gsap.set(lineRef.current, { scaleX: 0 });
      tl.to(
        lineRef.current,
        { scaleX: 1, duration: 1.2, ease: "power2.inOut" },
        "-=0.8"
      );

      gsap.set(ctaRef.current, { opacity: 0, y: 20 });
      tl.to(ctaRef.current, { opacity: 1, y: 0, duration: 0.8 }, "-=0.4");
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="home"
      className="min-h-screen flex flex-col justify-center relative px-6 md:px-12 pt-20"
    >
      <div className="max-w-7xl w-full mx-auto">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted mb-10">
          Available for freelance &mdash; 2025
        </p>

        <h1
          ref={headingRef}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[9rem] font-bold tracking-tighter leading-[0.85]"
        >
          <span className="block overflow-hidden">
            <span className="hero-line-inner block">A Seriously</span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line-inner block">
              Good{" "}
              <span className="relative inline-block w-[2.5ch] sm:w-[3ch] md:w-[3.5ch] align-bottom">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={rotatingWords[wordIndex]}
                    className="absolute left-0 bottom-0 text-muted italic"
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {rotatingWords[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line-inner block text-muted">Engineer.</span>
          </span>
        </h1>

        <div ref={lineRef} className="h-px bg-border mt-14 origin-left" />

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mt-8">
          <p
            ref={subtitleRef}
            className="text-muted text-lg md:text-xl max-w-lg leading-relaxed"
          >
            Passionate about merging design and engineering, I craft smooth,
            interactive experiences with purpose.
          </p>
        </div>
      </div>

      <div
        ref={ctaRef}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
            Scroll for more
          </span>
          <svg
            width="16"
            height="24"
            viewBox="0 0 16 24"
            fill="none"
            className="text-muted"
          >
            <rect
              x="1"
              y="1"
              width="14"
              height="22"
              rx="7"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <motion.circle
              cx="8"
              cy="8"
              r="2"
              fill="currentColor"
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
