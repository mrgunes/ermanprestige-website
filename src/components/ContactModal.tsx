"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  location: z.string().min(2, "Please enter your location"),
  message: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("Something went wrong. Please try again.");
      }

      setSubmitted(true);
      reset();
    } catch {
      setError(
        "Something went wrong. Please try again or contact us directly.",
      );
    }
  };

  const handleClose = () => {
    onClose();
    // Reset form state after animation
    setTimeout(() => {
      setSubmitted(false);
      setError(null);
      reset();
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-forest/40 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative w-full max-w-lg bg-cream rounded-3xl shadow-2xl overflow-hidden"
          >
            {/* Close button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-cream-dark/50 flex items-center justify-center text-forest/60 hover:text-forest transition-colors z-10"
              aria-label="Close"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M2 2l12 12M14 2L2 14" />
              </svg>
            </button>

            <div className="p-8 sm:p-10">
              {submitted ? (
                /* Success State */
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 rounded-full bg-sage/20 flex items-center justify-center mx-auto mb-6">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="text-sage"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </div>
                  <h3 className="font-heading text-2xl text-forest mb-3">
                    Thank You
                  </h3>
                  <p className="font-body text-forest/60 leading-relaxed">
                    We&apos;ve received your request. Irina will be in touch
                    within 24 hours to discuss your project.
                  </p>
                  <button
                    onClick={handleClose}
                    className="mt-8 px-8 py-3 bg-forest text-cream font-body text-sm rounded-full hover:bg-forest/90 transition-colors"
                  >
                    Close
                  </button>
                </motion.div>
              ) : (
                /* Form */
                <>
                  <div className="mb-8">
                    <p className="text-sm font-body tracking-[0.3em] text-sage uppercase mb-2">
                      Free Consultation
                    </p>
                    <h3 className="font-heading text-2xl sm:text-3xl text-forest">
                      Get Your Free Design Concept
                    </h3>
                    <p className="font-body text-sm text-forest/60 mt-2">
                      Tell us about your project and we&apos;ll be in touch
                      within 24 hours.
                    </p>
                  </div>

                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5"
                    noValidate
                  >
                    <div>
                      <label
                        htmlFor="name"
                        className="block font-body text-sm text-forest/70 mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        {...register("name")}
                        className="w-full px-4 py-3 rounded-xl bg-cream-dark/50 border border-sage/15 font-body text-forest placeholder:text-forest/30 focus:outline-none focus:border-sage/40 transition-colors"
                        placeholder="Your name"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs font-body text-terracotta">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block font-body text-sm text-forest/70 mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        {...register("email")}
                        className="w-full px-4 py-3 rounded-xl bg-cream-dark/50 border border-sage/15 font-body text-forest placeholder:text-forest/30 focus:outline-none focus:border-sage/40 transition-colors"
                        placeholder="your@email.com"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-body text-terracotta">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block font-body text-sm text-forest/70 mb-1.5"
                      >
                        Phone
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        {...register("phone")}
                        className="w-full px-4 py-3 rounded-xl bg-cream-dark/50 border border-sage/15 font-body text-forest placeholder:text-forest/30 focus:outline-none focus:border-sage/40 transition-colors"
                        placeholder="(555) 000-0000"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-body text-terracotta">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="location"
                        className="block font-body text-sm text-forest/70 mb-1.5"
                      >
                        Location (City, State)
                      </label>
                      <input
                        id="location"
                        type="text"
                        {...register("location")}
                        className="w-full px-4 py-3 rounded-xl bg-cream-dark/50 border border-sage/15 font-body text-forest placeholder:text-forest/30 focus:outline-none focus:border-sage/40 transition-colors"
                        placeholder="e.g. Montclair, NJ"
                      />
                      {errors.location && (
                        <p className="mt-1 text-xs font-body text-terracotta">
                          {errors.location.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block font-body text-sm text-forest/70 mb-1.5"
                      >
                        Tell us about your project{" "}
                        <span className="text-forest/40">(optional)</span>
                      </label>
                      <textarea
                        id="message"
                        rows={3}
                        {...register("message")}
                        className="w-full px-4 py-3 rounded-xl bg-cream-dark/50 border border-sage/15 font-body text-forest placeholder:text-forest/30 focus:outline-none focus:border-sage/40 transition-colors resize-none"
                        placeholder="What are you looking for in your new kitchen?"
                      />
                    </div>

                    {error && (
                      <p className="text-sm font-body text-terracotta">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 bg-terracotta text-cream font-body text-base tracking-wide rounded-full hover:bg-terracotta/90 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting
                        ? "Sending..."
                        : "Get Your Free Design Concept"}
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
