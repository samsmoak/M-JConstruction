import Link from "next/link";
import { Phone, MapPin, Clock, Mail } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent font-display text-xl text-accent-foreground">
                MJ
              </div>
              <div>
                <p className="font-display text-xl tracking-wide">
                  M & J Construction
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                  Stucco & EIFS
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {SITE_CONFIG.tagline} Premium stucco and EIFS contractors
              serving the DC Metro area with over a decade of excellence.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-lg tracking-wide text-foreground">
              Navigation
            </h3>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-lg tracking-wide text-foreground">
              Services
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="text-sm text-muted">Stucco Application</li>
              <li className="text-sm text-muted">EIFS Installation</li>
              <li className="text-sm text-muted">Exterior Repair</li>
              <li className="text-sm text-muted">Commercial Finishing</li>
              <li className="text-sm text-muted">Residential Finishing</li>
              <li className="text-sm text-muted">Custom Textures</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-lg tracking-wide text-foreground">
              Contact
            </h3>
            <ul className="mt-4 space-y-4">
              <li>
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-accent"
                >
                  <Phone className="h-4 w-4 shrink-0 text-accent" />
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-accent"
                >
                  <Mail className="h-4 w-4 shrink-0 text-accent" />
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-muted">
                <MapPin className="h-4 w-4 shrink-0 text-accent" />
                {SITE_CONFIG.address}
              </li>
              <li className="flex items-center gap-3 text-sm text-muted">
                <Clock className="h-4 w-4 shrink-0 text-accent" />
                {SITE_CONFIG.hours}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} M & J Construction. All rights
            reserved.
          </p>
          <div className="flex items-center gap-2 text-xs text-muted">
            <span className="inline-flex h-2 w-2 rounded-full bg-accent" />
            Serving {SITE_CONFIG.serviceArea}
          </div>
        </div>
      </div>
    </footer>
  );
}
