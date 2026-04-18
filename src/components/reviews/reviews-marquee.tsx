"use client";

import { Star, Quote } from "lucide-react";
import Marquee from "@/components/animations/marquee";
import type { Review } from "@/types";

interface ReviewsMarqueeProps {
  reviews: Review[];
}

function MarqueeCard({ review }: { review: Review }) {
  return (
    <div className="glass relative w-[350px] shrink-0 overflow-hidden rounded-2xl p-6">
      <Quote className="absolute right-3 top-3 h-8 w-8 text-accent/10" />
      <div className="flex gap-1">
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-accent text-accent" />
        ))}
      </div>
      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/80">
        &ldquo;{review.text}&rdquo;
      </p>
      <div className="mt-4 flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/20 text-xs font-display text-accent">
          {review.name.charAt(0)}
        </div>
        <p className="text-sm font-medium">{review.name}</p>
      </div>
    </div>
  );
}

export default function ReviewsMarquee({ reviews }: ReviewsMarqueeProps) {
  const firstHalf = reviews.slice(0, Math.ceil(reviews.length / 2));
  const secondHalf = reviews.slice(Math.ceil(reviews.length / 2));

  return (
    <div className="space-y-6">
      <Marquee speed={35} direction="left">
        {[...firstHalf, ...firstHalf].map((review, i) => (
          <MarqueeCard key={`${review.id}-${i}`} review={review} />
        ))}
      </Marquee>
      <Marquee speed={30} direction="right">
        {[...secondHalf, ...secondHalf].map((review, i) => (
          <MarqueeCard key={`${review.id}-${i}`} review={review} />
        ))}
      </Marquee>
    </div>
  );
}
