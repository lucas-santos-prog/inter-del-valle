"use client";

import { motion } from "framer-motion";

import { Timer, Target, Shield, MessageCircle } from "lucide-react";

const stats = [
  { icon: Timer, value: "7", label: "MINUTOS", desc: "por partida" },
  { icon: Target, value: "2", label: "GOLS", desc: "para vencer" },
  { icon: Shield, value: "4", label: "EQUIPES", desc: "por resenha" },
  { icon: MessageCircle, value: "0", label: "JULGAMENTOS", desc: "sempre" },
];

export default function HomeInformalEventSection() {
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden bg-secondary-mid/50">
      {/* Rotated grid decoration */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#F77F00 1px, transparent 1px), linear-gradient(90deg, #F77F00 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          transform: "rotate(7deg) scale(1.2)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary" />
            <span className="font-mono text-primary text-xs tracking-[0.4em] uppercase">
              Como Funciona
            </span>
            <span className="w-8 h-px bg-primary" />
          </div>
          <h2 className="font-heading text-4xl sm:text-6xl font-bold text-white leading-tight">
            A <span className="text-primary">RESENHA</span>
          </h2>
          <p className="mt-4 text-gray-light/50 text-lg font-body max-w-2xl mx-auto">
            Toda semana, equipes sorteadas se enfrentam em partidas rápidas.
            Quem perde, dá lugar. O objetivo? Jogar, praticar e se divertir.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative bg-secondary border border-white/5 p-6 sm:p-8 text-center hover:border-primary/30 transition-all duration-500"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <stat.icon
                  size={28}
                  className="mx-auto text-primary/60 mb-4 group-hover:text-primary transition-colors"
                />
                <span className="font-heading text-5xl sm:text-6xl font-bold text-white block">
                  {stat.value}
                </span>
                <span className="font-heading text-sm tracking-[0.3em] text-primary uppercase block mt-2">
                  {stat.label}
                </span>
                <span className="font-body text-gray-light/40 text-xs mt-1 block">
                  {stat.desc}
                </span>
              </div>

              {/* Corner decoration */}
              <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>

        {/* Process steps */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          {[
            {
              step: "01",
              title: "Sorteio",
              desc: "Equipes formadas aleatoriamente. Cada semana uma nova experiência.",
            },
            {
              step: "02",
              title: "Partida",
              desc: "7 minutos ou 2 gols. Quem perde sai, quem espera entra.",
            },
            {
              step: "03",
              title: "Resenha",
              desc: "Após os jogos, momento de convivência e prática do idioma.",
            },
          ].map((item, i) => (
            <div key={i} className="flex gap-4 items-start">
              <span className="font-mono text-primary/30 text-3xl font-bold shrink-0">
                {item.step}
              </span>
              <div>
                <h4 className="font-heading text-lg font-bold text-white tracking-wider uppercase">
                  {item.title}
                </h4>
                <p className="text-gray-light/40 text-sm font-body mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
