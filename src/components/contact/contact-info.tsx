"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export default function ContactInfo() {
  const contactDetails = [
    {
      icon: Phone,
      label: "Phone",
      value: SITE_CONFIG.phone,
      href: `tel:${SITE_CONFIG.phone}`,
      isPrimary: true,
    },
    {
      icon: Mail,
      label: "Email",
      value: SITE_CONFIG.email,
      href: `mailto:${SITE_CONFIG.email}`,
    },
    {
      icon: MapPin,
      label: "Location",
      value: SITE_CONFIG.address,
    },
    {
      icon: Clock,
      label: "Hours",
      value: SITE_CONFIG.hours,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Contact details */}
      <div className="space-y-4">
        {contactDetails.map((detail, i) => {
          const Icon = detail.icon;
          const content = (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`flex items-start gap-4 rounded-xl border border-white/10 bg-card p-4 transition-all ${
                detail.href ? "hover:border-accent/30 hover:bg-card/80" : ""
              } ${detail.isPrimary ? "border-accent/30" : ""}`}
            >
              <div
                className={`shrink-0 rounded-lg p-3 ${
                  detail.isPrimary
                    ? "bg-accent text-accent-foreground"
                    : "bg-accent/10 text-accent"
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted">
                  {detail.label}
                </p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {detail.value}
                </p>
              </div>
              {detail.isPrimary && (
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="ml-auto self-center"
                >
                  <div className="h-3 w-3 rounded-full bg-accent/50" />
                </motion.div>
              )}
            </motion.div>
          );

          return detail.href ? (
            <a key={detail.label} href={detail.href} className="block">
              {content}
            </a>
          ) : (
            <div key={detail.label}>{content}</div>
          );
        })}
      </div>

      {/* Service area */}
      <div className="rounded-xl border border-white/10 bg-card p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-accent">
          Service Area
        </p>
        <p className="mt-2 text-sm text-muted">{SITE_CONFIG.serviceArea}</p>
      </div>

      {/* Google Maps */}
      <div className="overflow-hidden rounded-xl border border-white/10">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3108.8!2d-77.06!3d38.83!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sFour+Mile+Rd%2C+Alexandria%2C+VA+22305!5e0!3m2!1sen!2sus!4v1700000000000"
          width="100%"
          height="250"
          style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="M & J Construction Location"
        />
      </div>
    </div>
  );
}
