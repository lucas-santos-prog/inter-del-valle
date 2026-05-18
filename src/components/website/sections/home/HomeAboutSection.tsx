"use client";

import { motion } from "framer-motion";
import { Globe, Users, Zap, ArrowRight } from "lucide-react";
import Link from "next/link";

const ABOUT_IMG = "/images/section-images/about-image.png";

const features = [
  {
    icon: Globe,
    title: "Imersão Linguística",
    desc: "Pratique idiomas de forma natural durante as partidas e resenhas.",
  },
  {
    icon: Users,
    title: "Zero Julgamento",
    desc: "Um espaço seguro para errar, aprender e evoluir sem pressão.",
  },
  {
    icon: Zap,
    title: "Partidas Dinâmicas",
    desc: "7 minutos ou 2 gols. Ritmo rápido, diversão garantida.",
  },
];

export default function HomeAboutSection() {
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      {/* Decorative line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-linear-to-b from-transparent to-primary/30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-sm">
              <img
                src={ABOUT_IMG}
                alt="Inter del Valle team"
                className="w-full h-125 object-contain"
              />
              <div className="absolute inset-0 bg-linear-to-t from-secondary/60 to-transparent" />
            </div>
            {/* Stats overlay */}
            <div className="absolute -bottom-6 -right-6 bg-primary px-8 py-6 rounded-sm">
              <span className="font-heading text-4xl font-bold text-secondary block">
                2026
              </span>
              <span className="font-mono text-secondary/70 text-xs tracking-wider uppercase">
                Fundação
              </span>
            </div>
            {/* Decorative corner */}
            <div className="absolute -top-4 -left-4 w-16 h-16 border-l-2 border-t-2 border-primary/40" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-primary" />
              <span className="font-mono text-primary text-xs tracking-[0.4em] uppercase">
                Sobre o Projeto
              </span>
            </div>

            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
              MAIS QUE UM
              <br />
              <span className="text-primary">TIME DE FUTEBOL</span>
            </h2>

            <p className="text-gray-light/60 text-lg font-body leading-relaxed mb-10">
              O Inter del Valle é um projeto que combina fut7 com prática de
              idiomas. Através de resenhas semanais e partidas amistosas,
              criamos um ambiente onde falar uma nova língua é tão natural
              quanto jogar bola.
            </p>

            {/* Feature cards */}
            <div className="space-y-4 mb-10">
              {features.map((feature, i) => (
                <div key={i} className="flex items-start gap-4 group">
                  <div className="w-12 h-12 shrink-0 flex items-center justify-center bg-primary/10 border border-primary/20 rounded-sm group-hover:bg-primary/20 transition-colors">
                    <feature.icon size={20} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-heading text-sm font-bold text-white tracking-wider uppercase">
                      {feature.title}
                    </h4>
                    <p className="text-gray-light/50 text-sm font-body mt-1">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/sobre"
              className="inline-flex items-center gap-2 text-primary font-heading text-sm tracking-[0.2em] uppercase hover:gap-4 transition-all duration-300 group"
            >
              Conheça a história completa
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
