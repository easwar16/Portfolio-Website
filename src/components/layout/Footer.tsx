"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import { socialLinks } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const elements =
        footerRef.current?.querySelectorAll(".footer-animate");
      if (elements) {
        gsap.from(elements, {
          y: 40,
          opacity: 0,
          duration: 1,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
          },
        });
      }

      const line = footerRef.current?.querySelector(".footer-line");
      if (line) {
        gsap.from(line, {
          scaleX: 0,
          duration: 1.5,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
          },
        });
      }
    },
    { scope: footerRef }
  );

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="py-32 md:py-44 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="footer-line h-px bg-border mb-20 origin-left" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20">
          <div>
            <p className="footer-animate font-mono text-xs uppercase tracking-[0.3em] text-muted mb-6">
              Get in Touch
            </p>
            <h2 className="footer-animate text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-8 leading-[0.9]">
              Let&apos;s work
              <br />
              <span className="text-muted">together.</span>
            </h2>
            <motion.a
              href="mailto:hello@example.com"
              className="footer-animate inline-block text-lg md:text-xl text-accent border-b border-border pb-1 hover:border-accent transition-colors duration-300"
              whileHover={{ x: 6 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              hello@example.com &rarr;
            </motion.a>
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <p className="footer-animate font-mono text-xs uppercase tracking-[0.3em] text-muted mb-8">
                Socials
              </p>
              <div className="flex flex-col gap-4">
                {socialLinks.map((link) => (
                  <motion.a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-animate text-base text-muted hover:text-foreground transition-colors duration-300 flex items-center gap-2"
                    whileHover={{ x: 8 }}
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 15,
                    }}
                  >
                    {link.platform}
                    <span className="text-xs">&rarr;</span>
                  </motion.a>
                ))}
              </div>
            </div>

            <p className="footer-animate font-mono text-xs text-muted/50 mt-16 md:mt-0">
              &copy; {new Date().getFullYear()} Easwar. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
