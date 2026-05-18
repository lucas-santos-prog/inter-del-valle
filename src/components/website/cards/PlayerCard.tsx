"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export interface PlayerCardData {
  id: string;
  name: string;
  number: number;
  position: string;
  goals: number;
  matches: number;
  photo: string | null;
  languages?: number;
}

interface PlayerCardProps {
  player: PlayerCardData;
  index: number;
}

export default function PlayerCard({ player, index }: PlayerCardProps) {
  const content = (
    <div className="group relative bg-navy-mid border border-white/5 overflow-hidden hover:border-orange/40 transition-all duration-500 block">
      <div className="absolute -top-4 -right-4 font-heading text-[120px] font-bold text-white/0.02 leading-none select-none">
        {String(player.number).padStart(2, "0")}
      </div>

      <div className="relative h-64 overflow-hidden bg-linear-to-b from-navy-mid to-navy">
        {player.photo ? (
          <img
            src={player.photo}
            alt={player.name}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-heading text-6xl font-bold text-orange/20">
              {player.number}
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-linear-to-t from-navy-mid via-transparent to-transparent" />

        <div className="absolute top-3 left-3 bg-orange px-3 py-1">
          <span className="font-mono text-navy text-[10px] font-bold tracking-wider uppercase">
            {player.position}
          </span>
        </div>
      </div>

      <div className="p-5 relative z-10">
        <div className="flex items-end justify-between mb-3">
          <div>
            <span className="font-mono text-orange text-xs">
              #{player.number}
            </span>

            <h3 className="font-heading text-xl font-bold text-white tracking-wider uppercase leading-tight">
              {player.name}
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-white/5">
          <PlayerStat value={player.goals} label="Gols" />

          <PlayerStat value={player.matches} label="Partidas" />

          <PlayerStat value={player.languages ?? 0} label="Idiomas" highlight />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-orange scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
    >
      {player.id ? (
        <Link href={`/jogadores/${player.id}`}>{content}</Link>
      ) : (
        content
      )}
    </motion.div>
  );
}

interface PlayerStatProps {
  value: number;
  label: string;
  highlight?: boolean;
}

function PlayerStat({ value, label, highlight = false }: PlayerStatProps) {
  return (
    <div className="text-center">
      <span
        className={`font-heading text-xl font-bold block ${
          highlight ? "text-orange" : "text-white"
        }`}
      >
        {value}
      </span>

      <span className="font-mono text-gray-light/30 text-[9px] tracking-wider uppercase">
        {label}
      </span>
    </div>
  );
}
