import type { Metadata } from "next";
import MotionWrapper from "@/components/animations/motion-wrapper";
import CardCarousel3D from "@/components/gallery/card-carousel-3d";
import MasonryGrid from "@/components/gallery/masonry-grid";
import CTASection from "@/components/sections/cta-section";
import { PROJECTS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse our portfolio of completed stucco and EIFS projects across Northern Virginia and the DC Metro Area.",
};

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-32">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <MotionWrapper>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              Our Portfolio
            </p>
            <h1 className="mt-4 font-display text-5xl tracking-wide sm:text-6xl lg:text-7xl">
              Project <span className="text-accent">Gallery</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
              Every project tells a story of craftsmanship, precision, and
              dedication. Explore our work across residential and commercial
              properties.
            </p>
          </MotionWrapper>
        </div>
      </section>

      {/* 3D Carousel */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CardCarousel3D projects={PROJECTS} />
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MasonryGrid projects={PROJECTS} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
