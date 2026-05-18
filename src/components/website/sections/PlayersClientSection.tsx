"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";

import type { PlayersPageDTO } from "@/services/players/get-players-page-data";
import PlayerCard from "../cards/PlayerCard";
import Image from "next/image";

const PLAYERS_BANNER = "/images/banners/players-banner.png";

interface JogadoresClientProps {
  data: PlayersPageDTO;
}

export function PlayersClientSection({ data }: JogadoresClientProps) {
  const [activePosition, setActivePosition] = useState("Todos");

  const players = data.players;

  const positionOptions = useMemo(() => {
    const positions = players
      .map((player) => player.position)
      .filter((position) => position !== "—");

    return ["Todos", ...Array.from(new Set(positions))];
  }, [players]);

  const filteredPlayers =
    activePosition === "Todos"
      ? players
      : players.filter((player) => player.position === activePosition);

  const totalGoals = players.reduce((acc, player) => acc + player.goals, 0);

  const totalMatches =
    players.length > 0
      ? Math.max(...players.map((player) => player.matches), 0)
      : 0;

  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-linear-to-b from-secondary via-secondary/95 to-secondary" />
          <Image
            src={PLAYERS_BANNER}
            alt=""
            fill
            className="object-cover object-top opacity-40 inset-0"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-8 h-px bg-primary" />

              <span className="font-mono text-primary text-xs tracking-[0.4em] uppercase">
                Elenco 2026
              </span>

              <span className="w-8 h-px bg-primary" />
            </div>

            <h1 className="font-heading text-5xl sm:text-7xl font-bold text-white leading-tight">
              JOGADORES & <span className="text-primary">STATS</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="py-12 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-8 sm:gap-16">
            {[
              { value: players.length, label: "Jogadores" },
              { value: totalGoals, label: "Gols Marcados" },
              { value: totalMatches, label: "Partidas" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="text-center"
              >
                <span className="font-heading text-4xl font-bold text-primary block">
                  {stat.value}
                </span>

                <span className="font-mono text-gray-light/40 text-xs tracking-wider uppercase">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2">
            {positionOptions.map((position) => (
              <button
                key={position}
                type="button"
                onClick={() => setActivePosition(position)}
                className={`px-6 py-2.5 font-heading text-xs tracking-[0.2em] uppercase transition-all duration-300 ${
                  activePosition === position
                    ? "bg-primary text-secondary"
                    : "bg-transparent border border-white/10 text-white/50 hover:border-primary/40 hover:text-primary"
                }`}
              >
                {position}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPlayers.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredPlayers.map((player, index) => (
                <PlayerCard key={player.id} player={player} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-light/30 font-body text-lg">
                Nenhum jogador encontrado.
              </p>
            </div>
          )}
        </div>
      </section>

      {players.length > 0 && (
        <section className="py-20 bg-secondary-mid/50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <span className="font-mono text-primary text-xs tracking-[0.4em] uppercase">
                Rankings
              </span>

              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mt-4">
                ARTILHEIROS
              </h2>
            </motion.div>

            <div className="space-y-3">
              {[...players]
                .sort((a, b) => b.goals - a.goals)
                .slice(0, 5)
                .map((player, index) => (
                  <motion.div
                    key={player.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4 bg-secondary border border-white/5 p-4 group hover:border-primary/30 transition-all"
                  >
                    <span
                      className={`font-heading text-2xl font-bold w-10 text-center ${
                        index === 0 ? "text-primary" : "text-white/20"
                      }`}
                    >
                      {index + 1}
                    </span>

                    <div className="flex-1">
                      <span className="font-heading text-sm font-bold text-white tracking-wider uppercase">
                        {player.name}
                      </span>

                      <span className="font-mono text-gray-light/30 text-xs block">
                        {player.position} · #{player.number}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="font-heading text-2xl font-bold text-primary">
                        {player.goals}
                      </span>

                      <span className="font-mono text-gray-light/30 text-xs block">
                        gols
                      </span>
                    </div>
                  </motion.div>
                ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
