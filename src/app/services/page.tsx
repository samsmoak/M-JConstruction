import type { Metadata } from "next";
import ServiceCard from "@/components/services/service-card";
import PinnedScrollSection from "@/components/services/pinned-scroll-section";
import CTASection from "@/components/sections/cta-section";
import MotionWrapper from "@/components/animations/motion-wrapper";
import { SERVICES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Expert stucco application, EIFS installation, exterior repair, and custom finishing services. Serving Alexandria, Arlington, Fairfax, and the DC Metro Area.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex items-center justify-center overflow-hidden pb-16 pt-32">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <MotionWrapper>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              Our Services
            </p>
            <h1 className="mt-4 font-display text-5xl tracking-wide sm:text-6xl lg:text-7xl">
              What We <span className="text-accent">Build</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
              From new construction to restoration, we offer comprehensive
              exterior finishing solutions tailored to your project&apos;s unique
              requirements.
            </p>
          </MotionWrapper>
        </div>
      </section>

      {/* Pinned scroll section */}
      <PinnedScrollSection />

      {/* All services grid */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionWrapper className="mb-16 text-center">
            <h2 className="font-display text-4xl tracking-wide sm:text-5xl">
              All Services
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted">
              Explore our full range of stucco and EIFS services for
              residential and commercial properties.
            </p>
          </MotionWrapper>

          <div className="grid gap-8 md:grid-cols-2">
            {SERVICES.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
