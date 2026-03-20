"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-cream-dark/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Decorative Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-t-[999px] rounded-b-3xl bg-sage/10 flex items-center justify-center overflow-hidden">
              <div className="text-center px-8">
                <span className="font-heading text-7xl lg:text-8xl text-sage/30 italic">
                  20+
                </span>
                <p className="font-body text-sm tracking-[0.2em] text-sage uppercase mt-2">
                  Years of Experience
                </p>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-sm font-body tracking-[0.3em] text-sage uppercase mb-4">
              About
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl text-forest mb-8">
              Meet Irina Erman
            </h2>
            <div className="space-y-5 font-body text-forest/70 leading-relaxed">
              <p>
                Irina Erman is a kitchen designer with over 20 years of
                experience helping homeowners transform their spaces into
                beautiful, functional kitchens tailored to their lifestyle.
              </p>
              <p>
                Based in the New Jersey and New York City metro area, Irina
                brings a refined eye for modern luxury — blending timeless
                elegance with practical design that works for real families.
              </p>
              <p>
                Every project begins with listening. Understanding how you live,
                cook, and gather is what allows Irina to create kitchens that
                feel truly yours — spaces you&apos;ll love living in every day.
              </p>
            </div>

            <div className="mt-10 flex gap-12">
              <div>
                <span className="font-heading text-3xl text-terracotta">
                  200+
                </span>
                <p className="font-body text-sm text-forest/50 mt-1">
                  Kitchens Designed
                </p>
              </div>
              <div>
                <span className="font-heading text-3xl text-terracotta">
                  NJ & NYC
                </span>
                <p className="font-body text-sm text-forest/50 mt-1">
                  Service Area
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
