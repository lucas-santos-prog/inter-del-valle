"use client";

import { motion } from "framer-motion";

import { Users, Target, MessageCircle, Swords } from "lucide-react";

export default function AboutPublicEventSecton() {
  return (
    <section className="py-20 sm:py-28 bg-secondary-mid/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-primary text-xs tracking-[0.4em] uppercase">
            O Formato
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mt-4">
            COMO FUNCIONA A <span className="text-primary">RESENHA</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Users,
              num: "01",
              title: "Sorteio de Equipes",
              desc: "3 a 4 equipes são sorteadas aleatoriamente. A cada semana, novas formações.",
            },
            {
              icon: Swords,
              num: "02",
              title: "Partida Relâmpago",
              desc: "Cada partida dura 7 minutos ou até alguém marcar 2 gols. Intenso e rápido.",
            },
            {
              icon: Target,
              num: "03",
              title: "Rotação Contínua",
              desc: "Quem perde sai e dá lugar para a equipe que está esperando. Todos jogam.",
            },
            {
              icon: MessageCircle,
              num: "04",
              title: "Resenha & Idiomas",
              desc: "Antes, durante e depois: o idioma estrangeiro é a língua oficial do evento.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-secondary border border-white/5 p-6 group hover:border-primary/30 transition-all duration-500"
            >
              <span className="font-mono text-orange/20 text-4xl font-bold">
                {item.num}
              </span>
              <div className="w-12 h-12 flex items-center justify-center bg-primary/10 border border-primary/20 rounded-sm mt-4 mb-4 group-hover:bg-primary/20 transition-colors">
                <item.icon size={20} className="text-primary" />
              </div>
              <h3 className="font-heading text-lg font-bold text-white tracking-wider uppercase">
                {item.title}
              </h3>
              <p className="text-gray-light/40 text-sm font-body mt-2 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
