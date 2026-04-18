"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PROJECTS } from "@/lib/constants";
import { staggerContainer, staggerItem } from "@/lib/animation-variants";

export default function GalleryPreview() {
  const previewProjects = PROJECTS.slice(0, 6);

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center"
        >
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Our Work
          </p>
          <h2 className="mt-4 font-display text-4xl tracking-wide sm:text-5xl lg:text-6xl">
            Featured Projects
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Browse our portfolio of completed stucco and EIFS projects across
            Northern Virginia and the DC Metro area.
          </p>
        </motion.div>

        {/* Gallery grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {previewProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={staggerItem}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 right-0 translate-y-4 p-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="mb-1 inline-block rounded-full bg-accent/20 px-2 py-0.5 text-xs font-medium uppercase text-accent">
                  {project.category}
                </span>
                <h3 className="font-display text-lg tracking-wide">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-white/70">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <Link
            href="/gallery"
            className="group inline-flex items-center gap-2 text-accent transition-colors hover:text-accent/80"
          >
            View Full Gallery
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
