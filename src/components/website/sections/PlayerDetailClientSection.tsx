"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ChevronLeft,
  Target,
  Calendar,
  Star,
  Footprints,
  Mail,
  Phone,
} from "lucide-react";

import type { PlayerDetailDTO } from "@/services/players/get-player-detail";

interface PlayerDetailClientProps {
  player: PlayerDetailDTO;
}

export function PlayerDetailClient({ player }: PlayerDetailClientProps) {
  const displayName = player.name;

  return (
    <>
      <section className="relative pt-32 pb-20 bg-secondary overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-secondary via-secondary/95 to-secondary" />

        {player.kitNumber && (
          <span className="absolute right-8 top-16 font-heading text-[20vw] font-bold text-white/3 leading-none select-none pointer-events-none">
            {player.kitNumber}
          </span>
        )}

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/jogadores"
            className="inline-flex items-center gap-2 text-primary/70 hover:text-primary font-mono text-xs tracking-widest uppercase mb-8 transition-colors"
          >
            <ChevronLeft size={14} />
            Jogadores
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row gap-8 items-start"
          >
            <div className="w-32 h-32 sm:w-40 sm:h-40 shrink-0 bg-secondary-mid border border-white/10 flex items-center justify-center overflow-hidden">
              {player.image ? (
                <img
                  src={player.image}
                  alt={displayName}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <span className="font-heading text-5xl font-bold text-primary/30">
                  {player.kitNumber ?? "?"}
                </span>
              )}
            </div>

            <div>
              {player.position && (
                <span className="font-mono text-primary text-xs tracking-[0.4em] uppercase">
                  {player.position}
                </span>
              )}

              <h1 className="font-heading text-4xl sm:text-6xl font-bold text-white mt-1 tracking-wider uppercase">
                {displayName}
              </h1>

              <div className="flex flex-wrap gap-4 mt-4">
                {player.kitNumber && (
                  <span className="font-mono text-gray-light/40 text-sm">
                    #{player.kitNumber}
                  </span>
                )}

                {player.domainFoot && (
                  <span className="flex items-center gap-1 font-mono text-gray-light/40 text-sm">
                    <Footprints size={12} className="text-primary/50" />
                    {player.domainFoot === "DESTRO" ? "Destro" : "Canhoto"}
                  </span>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mt-5">
                {player.email && (
                  <span className="flex items-center gap-2 font-mono text-gray-light/40 text-xs">
                    <Mail size={13} className="text-primary/50" />
                    {player.email}
                  </span>
                )}

                {player.phone && (
                  <span className="flex items-center gap-2 font-mono text-gray-light/40 text-xs">
                    <Phone size={13} className="text-primary/50" />
                    {player.phone}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-10 border-b border-white/5 bg-secondary-mid/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-10 justify-center sm:justify-start">
            {[
              {
                icon: Target,
                value: player.totalGoals,
                label: "Gols",
              },
              {
                icon: Calendar,
                value: player.eventHistory.length,
                label: "Partidas",
              },
              {
                icon: Star,
                value: player.eventHistory.filter(
                  (event) => event.goalsInEvent > 0,
                ).length,
                label: "Com Gol",
              },
            ].map((stat, index) => {
              const Icon = stat.icon;

              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 flex items-center justify-center bg-primary/10 border border-primary/20">
                    <Icon size={18} className="text-primary" />
                  </div>

                  <div>
                    <span className="font-heading text-2xl font-bold text-white block">
                      {stat.value}
                    </span>
                    <span className="font-mono text-gray-light/40 text-xs tracking-wider uppercase">
                      {stat.label}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-2xl font-bold text-white tracking-wider uppercase mb-8">
          Histórico de <span className="text-primary">Partidas</span>
        </h2>

        {player.eventHistory.length === 0 ? (
          <p className="text-gray-light/30 font-body">
            Nenhuma partida registrada ainda.
          </p>
        ) : (
          <div className="space-y-3">
            {player.eventHistory.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  href={`/evento/${event.id}`}
                  className={`flex items-center gap-4 bg-secondary border-l-4 p-4 group hover:bg-secondary-mid/50 transition-all ${
                    event.type === "RESENHA"
                      ? "border-primary"
                      : "border-white/20"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] tracking-wider uppercase px-2 py-0.5 shrink-0 ${
                      event.type === "RESENHA"
                        ? "bg-primary/20 text-primary"
                        : "bg-white/10 text-white/50"
                    }`}
                  >
                    {event.type}
                  </span>

                  <div className="flex-1 min-w-0">
                    <p className="font-heading text-sm font-bold text-white tracking-wider uppercase truncate">
                      {event.name}
                    </p>
                    <p className="font-mono text-gray-light/30 text-xs">
                      {event.date}
                    </p>
                  </div>

                  {event.goalsInEvent > 0 && (
                    <div className="flex items-center gap-1.5 shrink-0">
                      <Target size={12} className="text-primary" />
                      <span className="font-heading text-lg font-bold text-primary">
                        {event.goalsInEvent}
                      </span>
                      <span className="font-mono text-gray-light/30 text-xs">
                        gol{event.goalsInEvent > 1 ? "s" : ""}
                      </span>
                    </div>
                  )}

                  {event.finished && (
                    <span className="font-mono text-[10px] text-green-400 shrink-0">
                      Finalizado
                    </span>
                  )}
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
