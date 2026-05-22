"use client";

import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import CountdownTimer from "./CountdownTimer";
import { IEvent } from "@/app/(public)/calendario/page";

const nextResenhaDate = new Date();

nextResenhaDate.setDate(nextResenhaDate.getDate() + 3);

nextResenhaDate.setHours(19, 0, 0, 0);
export default function HomeCountdownSection() {
  return (
    <section className="py-16 bg-navy-mid/50 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row items-center justify-between gap-8"
        >
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Clock size={16} className="text-orange" />
              <span className="font-mono text-orange text-xs tracking-[0.4em] uppercase">
                Próxima Resenha
              </span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white">
              CONTAGEM <span className="text-orange">REGRESSIVA</span>
            </h2>
            <p className="text-gray-light/40 font-body text-sm mt-2">
              7 minutos. 2 gols. A sua vez está chegando.
            </p>
          </div>
          <CountdownTimer targetDate={nextResenhaDate.toISOString()} />
        </motion.div>
      </div>
    </section>
  );
}
