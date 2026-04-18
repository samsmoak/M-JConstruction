"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Heart, Award, Users, Target, Zap } from "lucide-react";
import MotionWrapper from "@/components/animations/motion-wrapper";
import CTASection from "@/components/sections/cta-section";
import { staggerContainer, staggerItem } from "@/lib/animation-variants";

gsap.registerPlugin(ScrollTrigger);

const timeline = [
  {
    year: "2014",
    title: "Founded in Alexandria",
    description:
      "M & J Construction was founded with a simple mission: deliver the highest quality exterior finishing in Northern Virginia.",
  },
  {
    year: "2016",
    title: "First Commercial Project",
    description:
      "Expanded into commercial work, completing our first office building facade in Arlington.",
  },
  {
    year: "2018",
    title: "EIFS Certification",
    description:
      "Team completed advanced EIFS training and certification, expanding our service capabilities.",
  },
  {
    year: "2020",
    title: "Team Expansion",
    description:
      "Grew to a full team of skilled craftsmen, enabling us to take on larger projects across the DC Metro area.",
  },
  {
    year: "2023",
    title: "100+ Projects Milestone",
    description:
      "Reached our 100th completed project while maintaining a perfect 5.0 star rating.",
  },
  {
    year: "2025",
    title: "Industry Leaders",
    description:
      "Recognized as one of the top stucco and EIFS contractors in Northern Virginia.",
  },
];

const values = [
  {
    icon: Shield,
    title: "Quality First",
    description:
      "Every project meets the highest standards of materials and craftsmanship.",
  },
  {
    icon: Heart,
    title: "Client Focused",
    description:
      "Your satisfaction drives every decision we make, from consultation to completion.",
  },
  {
    icon: Award,
    title: "Proven Excellence",
    description:
      "A perfect 5.0 rating earned through consistently exceptional results.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description:
      "Skilled professionals with decades of combined experience in exterior finishing.",
  },
  {
    icon: Target,
    title: "Precision",
    description:
      "Meticulous attention to detail in every texture, edge, and finish we apply.",
  },
  {
    icon: Zap,
    title: "Efficiency",
    description:
      "Projects completed on schedule and within budget, every single time.",
  },
];

export default function AboutPage() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!lineRef.current) return;

      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 60%",
            end: "bottom 60%",
            scrub: 1,
          },
        }
      );
    },
    { scope: timelineRef }
  );

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-32">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <MotionWrapper>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              About Us
            </p>
            <h1 className="mt-4 font-display text-5xl tracking-wide sm:text-6xl lg:text-7xl">
              Our <span className="text-accent">Story</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
              M & J Construction was built on a foundation of hard work, skilled
              craftsmanship, and an unwavering commitment to quality.
            </p>
          </MotionWrapper>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <MotionWrapper>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
                  alt="Construction professionals at work"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
              </div>
            </MotionWrapper>

            <MotionWrapper delay={0.2}>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
                Who We Are
              </p>
              <h2 className="mt-4 font-display text-3xl tracking-wide sm:text-4xl">
                A Family-Owned Company Built on Trust
              </h2>
              <div className="mt-6 space-y-4 text-muted">
                <p>
                  Founded in Alexandria, Virginia, M & J Construction began as a
                  small team with big ambitions. What started as a passion for
                  quality exterior finishing has grown into one of Northern
                  Virginia&apos;s most trusted stucco and EIFS contractors.
                </p>
                <p>
                  Our founders brought decades of hands-on experience from
                  projects across the region. They understood that great exterior
                  work isn&apos;t just about applying material &mdash; it&apos;s about
                  understanding architecture, preparing surfaces with care, and
                  delivering finishes that protect and beautify for decades.
                </p>
                <p>
                  Today, we serve homeowners, builders, and commercial
                  developers across Alexandria, Arlington, Fairfax, and the
                  entire DC Metro area. Every project, whether a single-family
                  home or a multi-story commercial building, receives the same
                  level of dedication and expertise.
                </p>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-card/30 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionWrapper className="mb-16 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              Our Values
            </p>
            <h2 className="mt-4 font-display text-4xl tracking-wide sm:text-5xl">
              What Drives Us
            </h2>
          </MotionWrapper>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  variants={staggerItem}
                  className="group rounded-xl border border-white/10 bg-card p-6 transition-all duration-500 hover:border-accent/30"
                  style={{ perspective: "1000px" }}
                >
                  <div className="transition-transform duration-500 group-hover:[transform:rotateX(2deg)_rotateY(-2deg)]">
                    <div className="mb-4 inline-flex rounded-lg bg-accent/10 p-3 text-accent">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-xl tracking-wide">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionWrapper className="mb-16 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              Our Journey
            </p>
            <h2 className="mt-4 font-display text-4xl tracking-wide sm:text-5xl">
              A Decade of Growth
            </h2>
          </MotionWrapper>

          <div ref={timelineRef} className="relative mx-auto max-w-3xl">
            {/* Animated line */}
            <div className="absolute left-4 top-0 bottom-0 w-px bg-white/10 sm:left-1/2">
              <div
                ref={lineRef}
                className="h-full w-full origin-top bg-accent"
              />
            </div>

            <div className="space-y-12">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`relative flex items-start gap-8 pl-12 sm:pl-0 ${
                    i % 2 === 0
                      ? "sm:flex-row sm:text-right"
                      : "sm:flex-row-reverse sm:text-left"
                  }`}
                >
                  {/* Content */}
                  <div className="flex-1">
                    <span className="font-display text-2xl text-accent">
                      {item.year}
                    </span>
                    <h3 className="mt-1 font-display text-xl tracking-wide">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted">
                      {item.description}
                    </p>
                  </div>

                  {/* Dot */}
                  <div className="absolute left-2.5 top-1 h-3 w-3 rounded-full border-2 border-accent bg-background sm:static sm:shrink-0 sm:self-start sm:mt-1" />

                  {/* Spacer for alignment */}
                  <div className="hidden flex-1 sm:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-card/30 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionWrapper className="mb-16 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              Our Team
            </p>
            <h2 className="mt-4 font-display text-4xl tracking-wide sm:text-5xl">
              The People Behind the Craft
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted">
              Our skilled team of professionals brings passion and expertise to
              every project.
            </p>
          </MotionWrapper>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {[
              {
                name: "Project Leadership",
                role: "Management & Planning",
                image:
                  "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
              },
              {
                name: "Expert Applicators",
                role: "Stucco & EIFS Specialists",
                image:
                  "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&q=80",
              },
              {
                name: "Quality Assurance",
                role: "Inspection & Finishing",
                image:
                  "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&q=80",
              },
            ].map((member) => (
              <motion.div
                key={member.name}
                variants={staggerItem}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-card"
                style={{ perspective: "1000px" }}
              >
                <div className="transition-transform duration-500 group-hover:[transform:rotateX(2deg)_rotateY(-3deg)]">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl tracking-wide">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-sm text-accent">{member.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
