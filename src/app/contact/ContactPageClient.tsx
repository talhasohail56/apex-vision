"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, CheckCircle, Loader2 } from "lucide-react";
import clsx from "clsx";
import Container from "@/components/ui/Container";
import SectionReveal from "@/components/ui/SectionReveal";
import Button from "@/components/ui/Button";
import AuroraBackground from "@/components/graphics/AuroraBackground";
import GridOverlay from "@/components/graphics/GridOverlay";

const budgetOptions = [
  "Under $5,000",
  "$5,000 – $10,000",
  "$10,000 – $25,000",
  "$25,000+",
  "Not sure yet",
];

const serviceOptions = [
  "Website Design & Development",
  "SEO Solutions",
  "Digital Marketing (PPC / Social)",
  "AI Marketing & Automation",
];

interface FormData {
  name: string;
  email: string;
  company: string;
  budget: string;
  services: string[];
  message: string;
}

export default function ContactPageClient() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    budget: "",
    services: [],
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function validate(): boolean {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    // Mock submit
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1500);
  }

  function toggleService(service: string) {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  }

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden pt-28 pb-12 md:pt-40 md:pb-24">
        <AuroraBackground />
        <GridOverlay />
        <Container className="relative z-10">
          <SectionReveal>
            <span className="mb-4 inline-block rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-300">
              Contact
            </span>
          </SectionReveal>
          <SectionReveal delay={0.05}>
            <h1 className="max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              Let&apos;s build something{" "}
              <span className="animate-shimmer bg-gradient-to-r from-indigo-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
                great together.
              </span>
            </h1>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <p className="mt-4 max-w-xl text-base text-zinc-400 md:mt-5 md:text-lg">
              Tell us about your project. We&apos;ll get back to you within 24
              hours with a plan.
            </p>
          </SectionReveal>
        </Container>
      </section>

      {/* Form section */}
      <section className="py-12 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-3 lg:gap-16">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <SectionReveal>
                <div className="space-y-6">
                  <div>
                    <h3 className="mb-2 text-sm font-semibold text-white">
                      Email us
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-zinc-400">
                      <Mail size={14} className="flex-shrink-0 text-indigo-400" />
                      hello@apexvision.co
                    </div>
                  </div>

                  <div>
                    <h3 className="mb-2 text-sm font-semibold text-white">
                      Location
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-zinc-400">
                      <MapPin size={14} className="flex-shrink-0 text-indigo-400" />
                      Karachi, Pakistan
                    </div>
                  </div>

                  <div>
                    <h3 className="mb-2 text-sm font-semibold text-white">
                      What happens next?
                    </h3>
                    <ol className="space-y-3 text-sm text-zinc-500">
                      <li className="flex gap-3">
                        <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-indigo-500/10 text-[10px] font-bold text-indigo-400">
                          1
                        </span>
                        We review your submission within 24 hours.
                      </li>
                      <li className="flex gap-3">
                        <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-indigo-500/10 text-[10px] font-bold text-indigo-400">
                          2
                        </span>
                        We schedule a free 30-min strategy call.
                      </li>
                      <li className="flex gap-3">
                        <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-indigo-500/10 text-[10px] font-bold text-indigo-400">
                          3
                        </span>
                        You receive a custom proposal and timeline.
                      </li>
                    </ol>
                  </div>
                </div>
              </SectionReveal>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 text-center md:p-12"
                  >
                    <CheckCircle size={48} className="mb-4 text-emerald-400" />
                    <h3 className="text-xl font-bold text-white md:text-2xl">
                      Message sent!
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-zinc-400">
                      Thanks for reaching out. We&apos;ll review your project
                      details and get back to you within 24 hours.
                    </p>
                    <div className="mt-6">
                      <Button
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({
                            name: "",
                            email: "",
                            company: "",
                            budget: "",
                            services: [],
                            message: "",
                          });
                        }}
                        variant="secondary"
                      >
                        Send Another Message
                      </Button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 md:space-y-6 md:p-8"
                    noValidate
                  >
                    {/* Name + Email row */}
                    <div className="grid gap-5 sm:grid-cols-2 md:gap-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-2 block text-sm font-medium text-zinc-300"
                        >
                          Name <span className="text-red-400">*</span>
                        </label>
                        <input
                          id="name"
                          type="text"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          className={clsx(
                            "w-full rounded-xl border bg-zinc-800/50 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-indigo-500",
                            errors.name ? "border-red-500" : "border-zinc-700"
                          )}
                          placeholder="Your name"
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs text-red-400">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2 block text-sm font-medium text-zinc-300"
                        >
                          Email <span className="text-red-400">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className={clsx(
                            "w-full rounded-xl border bg-zinc-800/50 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-indigo-500",
                            errors.email ? "border-red-500" : "border-zinc-700"
                          )}
                          placeholder="you@company.com"
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-red-400">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Company + Budget */}
                    <div className="grid gap-5 sm:grid-cols-2 md:gap-6">
                      <div>
                        <label
                          htmlFor="company"
                          className="mb-2 block text-sm font-medium text-zinc-300"
                        >
                          Company
                        </label>
                        <input
                          id="company"
                          type="text"
                          value={formData.company}
                          onChange={(e) =>
                            setFormData({ ...formData, company: e.target.value })
                          }
                          className="w-full rounded-xl border border-zinc-700 bg-zinc-800/50 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-indigo-500"
                          placeholder="Your company"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="budget"
                          className="mb-2 block text-sm font-medium text-zinc-300"
                        >
                          Budget Range
                        </label>
                        <select
                          id="budget"
                          value={formData.budget}
                          onChange={(e) =>
                            setFormData({ ...formData, budget: e.target.value })
                          }
                          className="w-full rounded-xl border border-zinc-700 bg-zinc-800/50 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-indigo-500"
                        >
                          <option value="">Select a range</option>
                          {budgetOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Services checkboxes */}
                    <div>
                      <label className="mb-3 block text-sm font-medium text-zinc-300">
                        Services interested in
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {serviceOptions.map((service) => (
                          <button
                            key={service}
                            type="button"
                            onClick={() => toggleService(service)}
                            className={clsx(
                              "rounded-lg border px-3 py-2 text-xs transition-all cursor-pointer sm:px-4 sm:text-sm",
                              formData.services.includes(service)
                                ? "border-indigo-500 bg-indigo-500/10 text-indigo-300"
                                : "border-zinc-700 text-zinc-500 hover:border-zinc-600 hover:text-zinc-300"
                            )}
                          >
                            {service}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="mb-2 block text-sm font-medium text-zinc-300"
                      >
                        Message <span className="text-red-400">*</span>
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className={clsx(
                          "w-full resize-none rounded-xl border bg-zinc-800/50 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-indigo-500",
                          errors.message ? "border-red-500" : "border-zinc-700"
                        )}
                        placeholder="Tell us about your project, goals, and timeline..."
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-red-400">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {/* Submit */}
                    <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
                      {submitting ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          Sending...
                        </>
                      ) : (
                        "Send Message"
                      )}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
