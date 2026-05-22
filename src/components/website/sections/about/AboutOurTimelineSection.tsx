"use client";

import { motion } from "framer-motion";

const timeline = [
  {
    year: "2026",
    title: "Fundação",
    desc: "Nasce o Inter del Valle com a missão de unir esporte e aprendizado de idiomas.",
  },
  {
    year: "2026",
    title: "Primeira Resenha",
    desc: "O formato de 7 minutos / 2 gols é testado e aprovado pelos participantes.",
  },
  {
    year: "2026",
    title: "Time Oficial",
    desc: "Formação do elenco para disputar amistosos contra outras equipes.",
  },
];

export default function AboutOurTimelineSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-primary text-xs tracking-[0.4em] uppercase">
            Jornada
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mt-4">
            NOSSA <span className="text-primary">LINHA DO TEMPO</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-linear-to-b from-primary/40 via-primary/20 to-transparent" />

          <div className="space-y-12">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex gap-6 items-start"
              >
                <div className="w-12 h-12 shrink-0 flex items-center justify-center bg-primary/10 border border-primary/30 rounded-full">
                  <span className="font-mono text-primary text-xs font-bold">
                    {item.year}
                  </span>
                </div>
                <div className="pt-2">
                  <h3 className="font-heading text-lg font-bold text-white tracking-wider uppercase">
                    {item.title}
                  </h3>
                  <p className="text-gray-light/40 text-sm font-body mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
