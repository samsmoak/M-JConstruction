"use client";

import { motion } from "framer-motion";
import CounterAnimation from "@/components/animations/counter-animation";
import { STATS } from "@/lib/constants";
import { staggerContainer, staggerItem } from "@/lib/animation-variants";

export default function StatsSection() {
  return (
    <section className="relative border-y border-white/10 bg-card/50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 gap-8 md:grid-cols-4"
        >
          {STATS.map((stat) => (
            <motion.div
              key={stat.label}
              variants={staggerItem}
              className="text-center"
            >
              <div className="font-display text-5xl tracking-wide text-accent sm:text-6xl">
                <CounterAnimation
                  value={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                />
              </div>
              <p className="mt-2 text-sm text-muted sm:text-base">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
