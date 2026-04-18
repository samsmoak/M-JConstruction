"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import type { Project } from "@/types";
import Lightbox from "./lightbox";

interface MasonryGridProps {
  projects: Project[];
}

const categories = [
  { label: "All", value: "all" },
  { label: "Stucco", value: "stucco" },
  { label: "EIFS", value: "eifs" },
  { label: "Commercial", value: "commercial" },
  { label: "Residential", value: "residential" },
];

export default function MasonryGrid({ projects }: MasonryGridProps) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <>
      {/* Filter tabs */}
      <div className="mb-12 flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setActiveFilter(cat.value)}
            className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors ${
              activeFilter === cat.value
                ? "text-accent-foreground"
                : "text-muted hover:text-foreground"
            }`}
          >
            {activeFilter === cat.value && (
              <motion.div
                layoutId="gallery-filter"
                className="absolute inset-0 rounded-full bg-accent"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
            <span className="relative z-10">{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div layout className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{
                duration: 0.4,
                delay: i * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mb-4 break-inside-avoid"
            >
              <button
                onClick={() => setSelectedProject(project)}
                className="group relative block w-full overflow-hidden rounded-xl"
              >
                <div
                  className={`relative ${
                    i % 3 === 0
                      ? "aspect-[3/4]"
                      : i % 3 === 1
                        ? "aspect-square"
                        : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="absolute bottom-0 left-0 right-0 translate-y-4 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="mb-1 inline-block rounded-full bg-accent/20 px-2 py-0.5 text-xs font-medium uppercase text-accent">
                      {project.category}
                    </span>
                    <h3 className="font-display text-lg tracking-wide text-white">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <Lightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        projects={filtered}
        onNavigate={setSelectedProject}
      />
    </>
  );
}
