"use client";

import { motion } from "framer-motion";
import { Users, Trophy, Heart, Languages } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Respeito",
    desc: "Cada pessoa é acolhida independente do nível de habilidade no idioma ou no futebol.",
  },
  {
    icon: Languages,
    title: "Imersão",
    desc: "A prática do idioma acontece naturalmente, dentro e fora de campo.",
  },
  {
    icon: Users,
    title: "Comunidade",
    desc: "Construímos laços que vão além das partidas.",
  },
  {
    icon: Trophy,
    title: "Evolução",
    desc: "Acompanhamos o crescimento de cada participante.",
  },
];

export default function AboutOurValuesSection() {
  return (
    <section className="py-20 sm:py-28 bg-navy-mid/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-orange text-xs tracking-[0.4em] uppercase">
            Princípios
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mt-4">
            NOSSOS <span className="text-orange">VALORES</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto flex items-center justify-center bg-orange/10 border border-orange/20 rounded-sm mb-4">
                <val.icon size={28} className="text-orange" />
              </div>
              <h3 className="font-heading text-base font-bold text-white tracking-wider uppercase">
                {val.title}
              </h3>
              <p className="text-gray-light/40 text-sm font-body mt-2 leading-relaxed">
                {val.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
