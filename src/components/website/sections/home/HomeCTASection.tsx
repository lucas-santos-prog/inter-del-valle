"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function () {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-primary" />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(#0D1B2A 1px, transparent 1px), linear-gradient(90deg, #0D1B2A 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono text-secondary/60 text-xs tracking-[0.4em] uppercase">
            Faça Parte
          </span>

          <h2 className="font-heading text-5xl sm:text-7xl lg:text-8xl font-bold text-secondary mt-4 leading-[0.9]">
            ENTRE EM
            <br />
            CAMPO
          </h2>

          <p className="mt-6 text-secondary/70 text-lg font-body max-w-lg mx-auto">
            Não importa seu nível de idioma ou de futebol. O que importa é a
            vontade de participar.
          </p>

          <Link
            href="/calendario#participar"
            className="inline-flex items-center gap-3 mt-10 px-10 py-5 bg-secondary text-white font-heading text-sm font-bold tracking-[0.2em] uppercase hover:bg-secondary-mid transition-all duration-300 group"
          >
            Quero Participar
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
