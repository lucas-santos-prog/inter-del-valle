"use client";

import { motion } from "framer-motion";

export default function AboutMissionSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src={"/assets/inter-logo.png"}
              alt="Inter del Valle"
              className="w-24 h-24 mb-6"
            />
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-6">
              NOSSA <span className="text-primary">MISSÃO</span>
            </h2>
            <div className="space-y-4 text-gray-light/60 font-body text-lg leading-relaxed">
              <p>
                O Inter del Valle nasceu com uma proposta única: ser um{" "}
                <strong className="text-white">
                  laboratório de alta performance humana
                </strong>{" "}
                que combina a energia do futsal com a prática de idiomas
                estrangeiros.
              </p>
              <p>
                Nosso projeto vai além de um time de fut7. Criamos situações
                reais que incentivam pessoas em processo de aprendizado
                linguístico a{" "}
                <strong className="text-primary">
                  falar sem medo de errar
                </strong>
                , usando o esporte como catalisador.
              </p>
              <p>
                Através de resenhas semanais e partidas amistosas,
                proporcionamos um ambiente onde a comunicação em uma segunda
                língua acontece naturalmente — seja chamando uma jogada,
                comemorando um gol ou batendo papo no pós-jogo.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src={"/images/section-images/team-preview-image.png"}
              alt="Time"
              className="w-full h-112.5 object-cover rounded-sm"
            />
            <div className="absolute inset-0 bg-linear-to-t from-secondary/50 to-transparent rounded-sm" />
            <div className="absolute -top-4 -right-4 w-16 h-16 border-r-2 border-t-2 border-primary/40" />
            <div className="absolute -bottom-4 -left-4 w-16 h-16 border-b-2 border-l-2 border-primary/40" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
