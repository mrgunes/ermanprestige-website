"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Custom Kitchen Design",
    description:
      "A kitchen designed around your life — from layout to every last detail, tailored to how you cook, entertain, and live.",
  },
  {
    title: "Layout Optimization",
    description:
      "Make the most of your space with smart, functional layouts that enhance flow and make everyday life effortless.",
  },
  {
    title: "Material & Finish Selection",
    description:
      "From marble countertops to custom cabinetry finishes, we guide you through selections that elevate your kitchen's look and feel.",
  },
  {
    title: "Project Guidance",
    description:
      "From concept to completion, Irina coordinates with contractors and tradespeople to bring your vision to life seamlessly.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-body tracking-[0.3em] text-sage uppercase mb-4">
            What We Offer
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-forest">
            Services
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group p-8 rounded-3xl bg-cream-dark/50 border border-sage/10 hover:border-sage/25 transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-full bg-terracotta/10 flex items-center justify-center mb-6">
                <span className="font-heading text-lg text-terracotta italic">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="font-heading text-xl text-forest mb-3">
                {service.title}
              </h3>
              <p className="font-body text-forest/60 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
