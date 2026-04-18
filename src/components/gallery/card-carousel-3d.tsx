"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import type { Project } from "@/types";

interface CardCarousel3DProps {
  projects: Project[];
}

export default function CardCarousel3D({ projects }: CardCarousel3DProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const totalCards = Math.min(projects.length, 7);
  const visibleProjects = projects.slice(0, totalCards);

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    startX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setIsDragging(false);
    const diff = e.clientX - startX.current;
    if (Math.abs(diff) > 50) {
      if (diff < 0 && activeIndex < totalCards - 1) {
        setActiveIndex((i) => i + 1);
      } else if (diff > 0 && activeIndex > 0) {
        setActiveIndex((i) => i - 1);
      }
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((i) => (i + 1) % totalCards);
    }, 4000);
    return () => clearInterval(interval);
  }, [totalCards]);

  return (
    <div className="relative mx-auto w-full max-w-4xl">
      <div
        ref={containerRef}
        className="relative flex h-[400px] items-center justify-center"
        style={{ perspective: "1200px" }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        {visibleProjects.map((project, i) => {
          const offset = i - activeIndex;
          const absOffset = Math.abs(offset);
          const isActive = i === activeIndex;

          return (
            <motion.div
              key={project.id}
              className="absolute cursor-pointer overflow-hidden rounded-2xl shadow-2xl"
              animate={{
                x: offset * 250,
                z: -absOffset * 150,
                rotateY: offset * -15,
                scale: isActive ? 1 : 0.85 - absOffset * 0.05,
                opacity: absOffset > 2 ? 0 : 1 - absOffset * 0.2,
              }}
              transition={{
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                transformStyle: "preserve-3d",
                width: 320,
                height: 360,
                zIndex: totalCards - absOffset,
              }}
              onClick={() => setActiveIndex(i)}
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
                sizes="320px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="mb-1 inline-block rounded-full bg-accent/20 px-2 py-0.5 text-xs font-medium uppercase text-accent">
                  {project.category}
                </span>
                <h3 className="font-display text-xl tracking-wide text-white">
                  {project.title}
                </h3>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Dots */}
      <div className="mt-8 flex justify-center gap-2">
        {visibleProjects.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === activeIndex ? "w-8 bg-accent" : "w-2 bg-white/20"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
