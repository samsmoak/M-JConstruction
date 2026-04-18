import type { Metadata } from "next";
import MotionWrapper from "@/components/animations/motion-wrapper";
import ContactForm from "@/components/contact/contact-form";
import ContactInfo from "@/components/contact/contact-info";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get a free estimate from M & J Construction. Call (571) 263-7138 or send us a message. Available 24/7 for stucco and EIFS projects.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-32">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <MotionWrapper>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              Get In Touch
            </p>
            <h1 className="mt-4 font-display text-5xl tracking-wide sm:text-6xl lg:text-7xl">
              Contact <span className="text-accent">Us</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
              Ready to start your project? Get a free estimate today. Our team
              is available 24/7 to discuss your exterior finishing needs.
            </p>
          </MotionWrapper>
        </div>
      </section>

      {/* Form + Info */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Form */}
            <MotionWrapper>
              <div className="rounded-2xl border border-white/10 bg-card p-6 sm:p-8">
                <h2 className="mb-6 font-display text-2xl tracking-wide">
                  Send Us a Message
                </h2>
                <ContactForm />
              </div>
            </MotionWrapper>

            {/* Info */}
            <MotionWrapper delay={0.2}>
              <ContactInfo />
            </MotionWrapper>
          </div>
        </div>
      </section>
    </>
  );
}
