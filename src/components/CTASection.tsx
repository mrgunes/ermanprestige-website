"use client";

import { motion } from "framer-motion";

export default function CTASection({
  onOpenContact,
}: {
  onOpenContact: () => void;
}) {
  return (
    <section className="py-24 lg:py-32 bg-forest relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-sage/5 -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-terracotta/5 translate-y-1/2 -translate-x-1/2" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm font-body tracking-[0.3em] text-sage uppercase mb-4">
            Let&apos;s Begin
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-cream mb-6">
            Ready to Transform Your Kitchen?
          </h2>
          <p className="font-body text-cream/60 leading-relaxed mb-10 max-w-xl mx-auto">
            Start with a complimentary design concept. No commitment, no
            pressure — just a conversation about creating a kitchen you&apos;ll
            love for years to come.
          </p>

          <button
            onClick={onOpenContact}
            className="px-10 py-4 bg-terracotta text-cream font-body text-base tracking-wide rounded-full hover:bg-terracotta/90 transition-all duration-500 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            Get Your Free Design Concept
          </button>
        </motion.div>
      </div>
    </section>
  );
}
