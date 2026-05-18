"use client";

import { motion } from "framer-motion";

export default function AboutBannerSection() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-linear-to-b from-secondary via-secondary/95 to-secondary" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary" />
            <span className="font-mono text-primary text-xs tracking-[0.4em] uppercase">
              Nossa História
            </span>
            <span className="w-8 h-px bg-primary" />
          </div>
          <h1 className="font-heading text-5xl sm:text-7xl font-bold text-white leading-tight">
            SOBRE O <span className="text-primary">PROJETO</span>
          </h1>
        </motion.div>
      </div>
    </section>
  );
}
