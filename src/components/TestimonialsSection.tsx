"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "Irina transformed our outdated kitchen into a stunning modern space. Her attention to detail and understanding of our lifestyle made the entire process effortless.",
    name: "Sarah M.",
    location: "Short Hills, NJ",
  },
  {
    quote:
      "Working with Irina was an absolute pleasure. She listened to every detail and delivered a kitchen that exceeded our expectations. We couldn't be happier.",
    name: "David & Lisa R.",
    location: "Upper West Side, NYC",
  },
  {
    quote:
      "From the first consultation to the final reveal, Irina's professionalism and design expertise were evident. Our kitchen is now the heart of our home.",
    name: "Michael T.",
    location: "Montclair, NJ",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-body tracking-[0.3em] text-sage uppercase mb-4">
            Client Stories
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-forest">
            What Our Clients Say
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="p-8 rounded-3xl bg-cream-dark/50 border border-sage/10"
            >
              {/* Quote mark */}
              <span className="font-heading text-5xl text-terracotta/30 leading-none">
                &ldquo;
              </span>
              <p className="font-body text-forest/70 leading-relaxed mt-2 mb-6">
                {testimonial.quote}
              </p>
              <div>
                <p className="font-heading text-sm text-forest">
                  {testimonial.name}
                </p>
                <p className="font-body text-xs text-sage">
                  {testimonial.location}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Placeholder notice */}
        <p className="text-center text-xs font-body text-sage/60 mt-8 italic">
          Placeholder testimonials — will be replaced with real client reviews
        </p>
      </div>
    </section>
  );
}
