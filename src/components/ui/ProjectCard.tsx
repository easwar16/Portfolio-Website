"use client";

import { motion } from "motion/react";
import { Project } from "@/types";

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <motion.a
      href={project.href || "#"}
      target={project.href && project.href !== "#" ? "_blank" : undefined}
      rel="noopener noreferrer"
      className="group block"
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden bg-card border border-border mb-6">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900"
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 200, damping: 25 }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-lg md:text-2xl text-muted/40 uppercase tracking-[0.2em]">
            {project.category}
          </span>
        </div>
        <div className="absolute top-4 right-4 md:top-6 md:right-6">
          <span className="font-mono text-xs text-muted/50 uppercase tracking-widest">
            0{index + 1}
          </span>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 md:gap-8">
        <div className="flex-1">
          <div className="flex items-baseline gap-4 mb-2">
            <h3 className="text-2xl md:text-3xl font-semibold text-foreground group-hover:text-accent transition-colors duration-300 tracking-tight">
              {project.title}
            </h3>
            <span className="font-mono text-xs text-muted shrink-0">
              ({project.year})
            </span>
          </div>
          <p className="text-muted text-sm md:text-base leading-relaxed max-w-xl">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 md:flex-col md:items-end md:gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[11px] text-muted/70 uppercase tracking-wider"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.a>
  );
}
