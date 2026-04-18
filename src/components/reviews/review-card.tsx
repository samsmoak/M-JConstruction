"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import type { Review } from "@/types";

interface ReviewCardProps {
  review: Review;
  index?: number;
}

export default function ReviewCard({ review, index = 0 }: ReviewCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="glass relative overflow-hidden rounded-2xl p-6"
    >
      <Quote className="absolute right-4 top-4 h-10 w-10 text-accent/10" />

      {/* Stars */}
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.1, duration: 0.3 }}
          >
            <Star
              className={`h-4 w-4 ${
                i < review.rating
                  ? "fill-accent text-accent"
                  : "text-white/20"
              }`}
            />
          </motion.div>
        ))}
      </div>

      {/* Text */}
      <p className="mt-4 text-sm leading-relaxed text-white/80">
        &ldquo;{review.text}&rdquo;
      </p>

      {/* Author */}
      <div className="mt-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 font-display text-sm text-accent">
          {review.name.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-medium text-foreground">{review.name}</p>
          <div className="flex items-center gap-2">
            {review.isVerified && (
              <span className="text-xs text-accent">Verified Review</span>
            )}
            <span className="text-xs text-muted">
              {new Date(review.date).toLocaleDateString("en-US", {
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
