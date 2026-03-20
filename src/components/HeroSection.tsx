"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroSection({
  onOpenContact,
}: {
  onOpenContact: () => void;
}) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80&auto=format"
          alt="Modern luxury kitchen interior"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cream/95 via-cream/80 to-cream/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12 py-32 lg:py-40">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-sm font-body tracking-[0.3em] text-sage uppercase mb-6"
          >
            Luxury Kitchen Design — NJ &amp; NYC
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-heading text-4xl sm:text-5xl lg:text-6xl text-forest leading-[1.1] mb-6"
          >
            Luxury Kitchens{" "}
            <span className="italic text-terracotta">Designed</span> for Modern
            Living
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-body text-lg text-forest/70 leading-relaxed mb-10 max-w-lg"
          >
            Over 20 years of experience creating custom kitchens for NJ &amp;
            NYC homeowners who expect nothing less than exceptional.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
          >
            <button
              onClick={onOpenContact}
              className="px-8 py-4 bg-terracotta text-cream font-body text-base tracking-wide rounded-full hover:bg-terracotta/90 transition-all duration-500 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Get Your Free Design Concept
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-body tracking-widest text-forest/40 uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-8 bg-forest/20"
        />
      </motion.div>
    </section>
  );
}
