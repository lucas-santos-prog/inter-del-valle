"use client";

import { motion } from "framer-motion";
import { Users, Calendar, MapPin } from "lucide-react";
import CalendarContactForm from "../../forms/CalendarContactForm";

export default function CalendarContactSection() {
  return (
    <section id="participar" className="py-20 sm:py-28 bg-secondary-mid/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img
              src={"/assets/inter-logo.png"}
              alt="Inter del Valle"
              className="w-20 h-20 mb-6"
            />
            <span className="font-mono text-primary text-xs tracking-[0.4em] uppercase block mb-4">
              Junte-se a Nós
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
              QUERO
              <br />
              <span className="text-primary">PARTICIPAR</span>
            </h2>
            <p className="text-gray-light/60 text-lg font-body leading-relaxed mb-8">
              Preencha o formulário e entraremos em contato com todas as
              informações sobre como participar das resenhas semanais ou do time
              oficial.
            </p>
            <div className="space-y-4">
              {[
                {
                  icon: Users,
                  text: "Aberto para todos os níveis de habilidade",
                },
                { icon: Calendar, text: "Resenhas toda quinta-feira às 19h" },
                { icon: MapPin, text: "São Paulo, SP" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 flex items-center justify-center bg-primary/10 border border-primary/20 rounded-sm">
                    <item.icon size={18} className="text-primary" />
                  </div>
                  <span className="text-gray-light/50 font-body text-sm">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-secondary-mid border border-white/5 p-6 sm:p-8"
          >
            <CalendarContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
