"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Layers, Shield, Wrench } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  {
    icon: Layers,
    title: "Premium Materials",
    description:
      "We source only the highest-grade stucco mixes, EIFS boards, and acrylic finishes from trusted manufacturers. Every material is chosen for durability, weather resistance, and long-term performance.",
  },
  {
    icon: Shield,
    title: "Expert Craftsmanship",
    description:
      "Our team brings over a decade of specialized experience in exterior finishing. From surface preparation to final texture, every step is executed with precision and attention to detail.",
  },
  {
    icon: Wrench,
    title: "Complete Solutions",
    description:
      "We handle the entire process — inspection, preparation, application, and cleanup. One team, one point of contact, and a commitment to delivering results that exceed expectations.",
  },
];

export default function PinnedScrollSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current || !contentRef.current) return;

      const panels = contentRef.current.querySelectorAll(".scroll-panel");

      panels.forEach((panel, i) => {
        gsap.fromTo(
          panel,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: panel,
              start: "top 80%",
              end: "top 30%",
              scrub: 1,
            },
          }
        );

        if (i < panels.length - 1) {
          gsap.to(panel, {
            opacity: 0.3,
            scale: 0.95,
            scrollTrigger: {
              trigger: panels[i + 1],
              start: "top 80%",
              end: "top 40%",
              scrub: 1,
            },
          });
        }
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Why Choose Us
          </p>
          <h2 className="mt-4 font-display text-4xl tracking-wide sm:text-5xl">
            The M & J Difference
          </h2>
        </div>

        <div ref={contentRef} className="space-y-16">
          {highlights.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="scroll-panel mx-auto max-w-3xl rounded-2xl border border-white/10 bg-card p-8 sm:p-12"
              >
                <div className="flex items-start gap-6">
                  <div className="shrink-0 rounded-xl bg-accent/10 p-4 text-accent">
                    <Icon className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl tracking-wide sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
