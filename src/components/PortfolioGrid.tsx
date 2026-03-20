"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const portfolioImages = [
  {
    src: "https://images.unsplash.com/photo-1556912167-f556f1f39fdf?w=800&q=80&auto=format",
    alt: "Modern luxury kitchen with marble countertops",
  },
  {
    src: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80&auto=format",
    alt: "Bright contemporary kitchen design",
  },
  {
    src: "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80&auto=format",
    alt: "Clean modern kitchen with natural light",
  },
  {
    src: "https://images.unsplash.com/photo-1493666438817-866a91353ca9?w=800&q=80&auto=format",
    alt: "Elegant kitchen with premium finishes",
  },
  {
    src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80&auto=format",
    alt: "Stylish modern kitchen interior",
  },
  {
    src: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=800&q=80&auto=format",
    alt: "Luxury kitchen with modern appliances",
  },
];

export default function PortfolioGrid() {
  return (
    <section id="portfolio" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-body tracking-[0.3em] text-sage uppercase mb-4">
            Our Work
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-forest">
            Selected Projects
          </h2>
        </motion.div>

        {/* Grid with arch-style images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-3xl bg-cream-dark">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-forest/0 group-hover:bg-forest/10 transition-colors duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Placeholder notice */}
        <p className="text-center text-xs font-body text-sage/60 mt-8 italic">
          Placeholder — will be replaced with real projects
        </p>
      </div>
    </section>
  );
}
