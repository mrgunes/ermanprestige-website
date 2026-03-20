"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Consultation",
    description:
      "We start with a conversation about your vision, lifestyle, and goals. This is where your dream kitchen begins to take shape.",
  },
  {
    number: "02",
    title: "Design Concept",
    description:
      "Irina creates a custom design concept — including layout, materials, and finishes — tailored to your space and style.",
  },
  {
    number: "03",
    title: "Project Execution",
    description:
      "From sourcing to installation coordination, we guide every step to ensure your kitchen is delivered beautifully and on time.",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="py-24 lg:py-32 bg-cream-dark/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-body tracking-[0.3em] text-sage uppercase mb-4">
            How It Works
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-forest">
            Your Journey to a Dream Kitchen
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="text-center relative"
            >
              {/* Connector line (desktop only) */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-px bg-sage/20" />
              )}

              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-cream border-2 border-sage/20 mb-6">
                <span className="font-heading text-2xl text-terracotta italic">
                  {step.number}
                </span>
              </div>
              <h3 className="font-heading text-xl text-forest mb-3">
                {step.title}
              </h3>
              <p className="font-body text-forest/60 leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
