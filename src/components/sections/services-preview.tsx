"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Layers, Shield, Wrench, Building2 } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { staggerContainer, staggerItem } from "@/lib/animation-variants";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers,
  Shield,
  Wrench,
  Building2,
};

export default function ServicesPreview() {
  const topServices = SERVICES.slice(0, 4);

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
            What We Do
          </p>
          <h2 className="mt-4 font-display text-4xl tracking-wide sm:text-5xl lg:text-6xl">
            Our Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            From traditional stucco application to advanced EIFS systems, we
            deliver exterior finishing solutions that protect and beautify your
            property.
          </p>
        </motion.div>

        {/* Service cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {topServices.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                variants={staggerItem}
                className="group relative overflow-hidden rounded-xl border border-white/10 bg-card p-6 transition-all duration-500 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="relative z-10">
                  {Icon && (
                    <div className="mb-4 inline-flex rounded-lg bg-accent/10 p-3 text-accent">
                      <Icon className="h-6 w-6" />
                    </div>
                  )}
                  <h3 className="font-display text-xl tracking-wide">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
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
            href="/services"
            className="group inline-flex items-center gap-2 text-accent transition-colors hover:text-accent/80"
          >
            View All Services
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
