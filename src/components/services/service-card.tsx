"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Layers, Shield, Wrench, Building2, Home, Paintbrush } from "lucide-react";
import type { Service } from "@/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers,
  Shield,
  Wrench,
  Building2,
  Home,
  Paintbrush,
};

interface ServiceCardProps {
  service: Service;
  index: number;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = iconMap[service.icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-card transition-all duration-500 hover:border-accent/30 hover:shadow-xl hover:shadow-accent/5"
    >
      {/* Image */}
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
        {Icon && (
          <div className="absolute bottom-4 left-4 inline-flex rounded-xl bg-accent/20 p-3 text-accent backdrop-blur-sm">
            <Icon className="h-6 w-6" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-display text-2xl tracking-wide">{service.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {service.longDescription}
        </p>
      </div>

      {/* Hover glow */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-accent/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </motion.div>
  );
}
