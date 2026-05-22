"use client";

import { motion } from "framer-motion";
import { IEvent } from "@/app/(public)/calendario/page";
import Link from "next/link";
import { Calendar, ChevronRight, Clock, MapPin } from "lucide-react";

export default function EventCard({
  event,
  index,
  past,
}: {
  event: IEvent;
  index: number;
  past?: boolean;
}) {
  const isResenha = event.type === "RESENHA";
  const borderColor = isResenha ? "border-primary" : "border-white/20";
  const opacity = past ? "opacity-60" : "";
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
    >
      <Link
        href={`/evento/${event.id}`}
        className={`bg-secondary border-l-4 ${borderColor} ${opacity} p-6 group hover:bg-secondary-mid/50 transition-all duration-300 flex flex-col sm:flex-row sm:items-start justify-between gap-4`}
      >
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span
              className={`font-mono text-[10px] tracking-wider uppercase px-2 py-0.5 ${
                isResenha
                  ? "bg-primary/20 text-primary"
                  : "bg-white/10 text-white/60"
              }`}
            >
              {event.type}
            </span>
            {event.finished && (
              <span className="font-mono text-[10px] tracking-wider uppercase px-2 py-0.5 bg-green-500/20 text-green-400">
                Finalizado
              </span>
            )}
            <span className="font-mono text-[10px] text-primary/40 group-hover:text-primary tracking-wider uppercase flex items-center gap-1 transition-colors ml-auto">
              Ver detalhes <ChevronRight size={10} />
            </span>
          </div>
          <h3 className="font-heading text-xl font-bold text-white tracking-wider uppercase">
            {event.name}
          </h3>
          {event.description && (
            <p className="text-gray-light/40 text-sm font-body mt-2">
              {event.description}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-2 sm:text-right shrink-0">
          {event.date && (
            <div className="flex items-center gap-2 sm:justify-end">
              <Calendar size={14} className="text-primary/60" />
              <span className="font-mono text-gray-light/50 text-xs">
                {event.date}
              </span>
            </div>
          )}
          {event.hour && (
            <div className="flex items-center gap-2 sm:justify-end">
              <Clock size={14} className="text-primary/60" />
              <span className="font-mono text-gray-light/50 text-xs">
                {event.hour}
              </span>
            </div>
          )}
          {event.address && (
            <div className="flex items-center gap-2 sm:justify-end">
              <MapPin size={14} className="text-primary/60" />
              <span className="font-mono text-gray-light/50 text-xs">
                {event.address}
              </span>
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
