"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleChange = (
    field: keyof FormData,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center rounded-2xl border border-accent/30 bg-card p-12 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          <CheckCircle className="h-16 w-16 text-accent" />
        </motion.div>
        <h3 className="mt-6 font-display text-2xl tracking-wide">
          Message Sent!
        </h3>
        <p className="mt-2 text-muted">
          Thank you for reaching out. We&apos;ll get back to you within 24 hours.
        </p>
        <button
          onClick={() => {
            setIsSubmitted(false);
            setFormData({ name: "", email: "", phone: "", service: "", message: "" });
          }}
          className="mt-6 rounded-full bg-accent px-6 py-2 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
        >
          Send Another Message
        </button>
      </motion.div>
    );
  }

  const fields: {
    name: keyof FormData;
    label: string;
    type: string;
    required?: boolean;
  }[] = [
    { name: "name", label: "Full Name", type: "text", required: true },
    { name: "email", label: "Email Address", type: "email", required: true },
    { name: "phone", label: "Phone Number", type: "tel" },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {fields.map((field) => (
        <div key={field.name} className="relative">
          <motion.label
            className="pointer-events-none absolute left-4 text-sm text-muted transition-all"
            animate={{
              top:
                focusedField === field.name || formData[field.name]
                  ? "0.25rem"
                  : "0.875rem",
              fontSize:
                focusedField === field.name || formData[field.name]
                  ? "0.625rem"
                  : "0.875rem",
              color:
                focusedField === field.name ? "#BADA54" : "#888888",
            }}
            transition={{ duration: 0.2 }}
          >
            {field.label}
            {field.required && " *"}
          </motion.label>
          <input
            type={field.type}
            value={formData[field.name]}
            onChange={(e) => handleChange(field.name, e.target.value)}
            onFocus={() => setFocusedField(field.name)}
            onBlur={() => setFocusedField(null)}
            required={field.required}
            className="w-full rounded-xl border border-white/10 bg-card px-4 pb-2 pt-5 text-sm text-foreground outline-none transition-all focus:border-accent focus:ring-1 focus:ring-accent/50"
          />
        </div>
      ))}

      {/* Service select */}
      <div className="relative">
        <motion.label
          className="pointer-events-none absolute left-4 text-sm text-muted transition-all"
          animate={{
            top:
              focusedField === "service" || formData.service
                ? "0.25rem"
                : "0.875rem",
            fontSize:
              focusedField === "service" || formData.service
                ? "0.625rem"
                : "0.875rem",
            color: focusedField === "service" ? "#BADA54" : "#888888",
          }}
          transition={{ duration: 0.2 }}
        >
          Service Needed
        </motion.label>
        <select
          value={formData.service}
          onChange={(e) => handleChange("service", e.target.value)}
          onFocus={() => setFocusedField("service")}
          onBlur={() => setFocusedField(null)}
          className="w-full appearance-none rounded-xl border border-white/10 bg-card px-4 pb-2 pt-5 text-sm text-foreground outline-none transition-all focus:border-accent focus:ring-1 focus:ring-accent/50"
        >
          <option value="" />
          <option value="stucco">Stucco Application</option>
          <option value="eifs">EIFS Installation</option>
          <option value="repair">Exterior Repair</option>
          <option value="commercial">Commercial Finishing</option>
          <option value="residential">Residential Finishing</option>
          <option value="custom">Custom Textures</option>
          <option value="other">Other</option>
        </select>
      </div>

      {/* Message */}
      <div className="relative">
        <motion.label
          className="pointer-events-none absolute left-4 text-sm text-muted transition-all"
          animate={{
            top:
              focusedField === "message" || formData.message
                ? "0.25rem"
                : "0.875rem",
            fontSize:
              focusedField === "message" || formData.message
                ? "0.625rem"
                : "0.875rem",
            color: focusedField === "message" ? "#BADA54" : "#888888",
          }}
          transition={{ duration: 0.2 }}
        >
          Tell us about your project *
        </motion.label>
        <textarea
          value={formData.message}
          onChange={(e) => handleChange("message", e.target.value)}
          onFocus={() => setFocusedField("message")}
          onBlur={() => setFocusedField(null)}
          required
          rows={5}
          className="w-full resize-none rounded-xl border border-white/10 bg-card px-4 pb-2 pt-5 text-sm text-foreground outline-none transition-all focus:border-accent focus:ring-1 focus:ring-accent/50"
        />
      </div>

      <motion.button
        type="submit"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-8 py-4 text-base font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
      >
        <Send className="h-4 w-4" />
        Send Message
      </motion.button>
    </form>
  );
}
