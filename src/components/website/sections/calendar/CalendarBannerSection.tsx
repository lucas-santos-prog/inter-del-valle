"use client";

import { motion } from "framer-motion";

export default function CalendarBannerSection() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-navy via-navy/95 to-navy" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-orange" />
            <span className="font-mono text-orange text-xs tracking-[0.4em] uppercase">
              Agenda & Contato
            </span>
            <span className="w-8 h-px bg-orange" />
          </div>
          <h1 className="font-heading text-5xl sm:text-7xl font-bold text-white leading-tight">
            CALENDÁRIO
          </h1>
        </motion.div>
      </div>
    </section>
  );
}
