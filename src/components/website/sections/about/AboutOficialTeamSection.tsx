"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Users,
  Target,
  MessageCircle,
  Swords,
  Trophy,
  Heart,
  Languages,
} from "lucide-react";

export default function AboutOficialTeamSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-primary text-xs tracking-[0.4em] uppercase">
            Além das Resenhas
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mt-4">
            O TIME <span className="text-primary">OFICIAL</span>
          </h2>
          <p className="mt-4 text-gray-light/50 text-lg font-body max-w-2xl mx-auto">
            Além das resenhas semanais, temos um time oficial que disputa
            partidas amistosas contra outras equipes. Uma experiência que leva o
            projeto a outro nível de competitividade e integração.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              icon: Globe,
              title: "Amistosos Multilíngues",
              desc: "Partidas contra outros times onde a comunicação acontece em múltiplos idiomas.",
            },
            {
              icon: Trophy,
              title: "Competições",
              desc: "Participação em torneios locais de fut7 representando o projeto.",
            },
            {
              icon: Heart,
              title: "Integração Total",
              desc: "Jogadores das resenhas podem ser convocados para o time oficial.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-secondary-mid/50 border border-white/5 p-8 text-center group hover:border-primary/30 transition-all"
            >
              <div className="w-16 h-16 mx-auto flex items-center justify-center bg-primary/10 border border-primary/20 rounded-full mb-6 group-hover:bg-primary/20 transition-colors">
                <item.icon size={28} className="text-primary" />
              </div>
              <h3 className="font-heading text-lg font-bold text-white tracking-wider uppercase">
                {item.title}
              </h3>
              <p className="text-gray-light/40 text-sm font-body mt-3 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
