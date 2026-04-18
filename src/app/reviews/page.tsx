import type { Metadata } from "next";
import MotionWrapper from "@/components/animations/motion-wrapper";
import ReviewsMarquee from "@/components/reviews/reviews-marquee";
import ReviewCard from "@/components/reviews/review-card";
import CTASection from "@/components/sections/cta-section";
import { REVIEWS, SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "Read what our clients say about M & J Construction. 5.0 star rating with 20+ verified Google reviews.",
};

export default function ReviewsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-32">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <MotionWrapper>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              Testimonials
            </p>
            <h1 className="mt-4 font-display text-5xl tracking-wide sm:text-6xl lg:text-7xl">
              Client <span className="text-accent">Reviews</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
              Our {SITE_CONFIG.rating} star rating speaks for itself. Here&apos;s
              what our clients have to say about working with M & J Construction.
            </p>
          </MotionWrapper>

          {/* Rating summary */}
          <MotionWrapper delay={0.2} className="mt-12">
            <div className="mx-auto inline-flex items-center gap-6 rounded-2xl border border-white/10 bg-card px-8 py-6">
              <div className="text-center">
                <p className="font-display text-5xl text-accent">
                  {SITE_CONFIG.rating}
                </p>
                <p className="mt-1 text-xs text-muted">Overall Rating</p>
              </div>
              <div className="h-12 w-px bg-white/10" />
              <div className="text-center">
                <p className="font-display text-5xl text-foreground">
                  {SITE_CONFIG.reviewCount}+
                </p>
                <p className="mt-1 text-xs text-muted">Google Reviews</p>
              </div>
            </div>
          </MotionWrapper>
        </div>
      </section>

      {/* Marquee */}
      <section className="overflow-hidden pb-24">
        <ReviewsMarquee reviews={REVIEWS} />
      </section>

      {/* All Reviews Grid */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionWrapper className="mb-12 text-center">
            <h2 className="font-display text-3xl tracking-wide sm:text-4xl">
              All Reviews
            </h2>
          </MotionWrapper>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.map((review, i) => (
              <ReviewCard key={review.id} review={review} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
