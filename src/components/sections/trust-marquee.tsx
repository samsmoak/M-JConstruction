"use client";

import Marquee from "@/components/animations/marquee";
import { TRUST_BADGES } from "@/lib/constants";

export default function TrustMarquee() {
  return (
    <section className="border-y border-white/5 bg-card/30 py-6">
      <Marquee speed={40} pauseOnHover>
        {TRUST_BADGES.map((badge) => (
          <div
            key={badge}
            className="flex shrink-0 items-center gap-3 text-sm font-medium text-muted"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {badge}
          </div>
        ))}
      </Marquee>
    </section>
  );
}
