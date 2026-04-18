"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Star, Quote } from "lucide-react";
import { REVIEWS } from "@/lib/constants";
import { staggerContainer, staggerItem } from "@/lib/animation-variants";

export default function TestimonialPreview() {
  const previewReviews = REVIEWS.slice(0, 3);

  return (
    <section className="bg-card/30 py-24">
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
            Testimonials
          </p>
          <h2 className="mt-4 font-display text-4xl tracking-wide sm:text-5xl lg:text-6xl">
            What Our Clients Say
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Don&apos;t just take our word for it &mdash; hear from homeowners and
            businesses who trust M & J Construction.
          </p>
        </motion.div>

        {/* Review cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-6 md:grid-cols-3"
        >
          {previewReviews.map((review) => (
            <motion.div
              key={review.id}
              variants={staggerItem}
              className="glass relative overflow-hidden rounded-2xl p-6"
            >
              <Quote className="absolute right-4 top-4 h-8 w-8 text-accent/10" />
              <div className="flex gap-1">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-accent text-accent"
                  />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/80">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 font-display text-sm text-accent">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium">{review.name}</p>
                  {review.isVerified && (
                    <p className="text-xs text-accent">Verified Review</p>
                  )}
                </div>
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
            href="/reviews"
            className="group inline-flex items-center gap-2 text-accent transition-colors hover:text-accent/80"
          >
            Read All Reviews
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
