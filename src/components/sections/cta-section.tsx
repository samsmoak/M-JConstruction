"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden py-24">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-r from-accent/10 via-accent/5 to-transparent" />
      <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-accent/5 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-accent/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <h2 className="font-display text-4xl tracking-wide sm:text-5xl lg:text-6xl">
            Ready to Transform
            <span className="text-accent"> Your Property?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
            Get a free estimate today. Our team is ready to bring your vision to
            life with expert craftsmanship and premium materials.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-base font-semibold text-accent-foreground transition-all hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/20"
            >
              Start Your Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={`tel:${SITE_CONFIG.phone}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 text-base font-medium text-foreground transition-all hover:border-accent/50 hover:bg-white/5"
            >
              <Phone className="h-4 w-4 text-accent" />
              Call {SITE_CONFIG.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
