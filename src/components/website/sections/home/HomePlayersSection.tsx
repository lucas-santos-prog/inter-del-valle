"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HomePlayersSection() {
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-primary" />
              <span className="font-mono text-primary text-xs tracking-[0.4em] uppercase">
                Time Oficial
              </span>
            </div>

            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
              CONHEÇA O<br />
              <span className="text-primary">ELENCO 2026</span>
            </h2>

            <p className="text-gray-light/60 text-lg font-body leading-relaxed mb-8">
              Nosso elenco oficial disputa partidas amistosas representando o
              projeto. Cada jogador carrega a missão de comunicar, jogar e
              inspirar.
            </p>

            {/* Mini stats */}
            <div className="flex gap-8 mb-10">
              {[
                { value: "15+", label: "Jogadores" },
                { value: "3", label: "Idiomas" },
                { value: "∞", label: "Motivação" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <span className="font-heading text-3xl font-bold text-primary block">
                    {stat.value}
                  </span>
                  <span className="font-mono text-gray-light/40 text-xs tracking-wider uppercase">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/jogadores"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-secondary font-heading text-sm font-bold tracking-[0.2em] uppercase hover:bg-white transition-all duration-300 group"
            >
              Ver Elenco Completo
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </motion.div>

          {/* Image composition */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              <img
                src={"/images/section-images/team-preview-image.png"}
                alt="Time Inter del Valle"
                className="w-full h-125 object-cover object-bottom-right rounded-sm"
              />
              <div className="absolute inset-0 bg-linear-to-l from-secondary/40 to-transparent rounded-sm" />
            </div>

            {/* Kit overlay */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-8 -left-8 w-40 h-48 bg-secondary-mid border border-primary/20 p-3 rounded-sm shadow-2xl shadow-black/40"
            >
              <img
                src={"/images/section-images/team-preview-kit.jpg"}
                alt="Kit 2026"
                className="w-full h-full object-contain"
              />
            </motion.div>

            {/* Corner decoration */}
            <div className="absolute -top-4 -right-4 w-16 h-16 border-r-2 border-t-2 border-primary/40" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
