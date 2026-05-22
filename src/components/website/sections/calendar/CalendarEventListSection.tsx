"use client";

import { IEvent } from "@/app/(public)/calendario/page";
import { motion } from "framer-motion";
import EventCard from "../../cards/EventCard";

export default function CalendarEventListSection({
  events,
}: {
  events: IEvent[];
}) {
  const upcoming = events.filter((event) => !event.finished);
  const finished = events.filter((event) => event.finished);

  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-orange text-xs tracking-[0.4em] uppercase">
            Próximos Eventos
          </span>

          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mt-4">
            AGENDA
          </h2>
        </motion.div>

        <div className="space-y-4">
          {upcoming.length === 0 && (
            <p className="text-gray-light/30 font-body text-center py-10">
              Nenhum evento agendado.
            </p>
          )}

          {upcoming.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}

          {finished.length > 0 && (
            <>
              <div className="pt-8 pb-4">
                <span className="font-mono text-gray-light/30 text-xs tracking-[0.4em] uppercase">
                  Eventos Passados
                </span>
              </div>

              {finished.map((event, index) => (
                <EventCard key={event.id} event={event} index={index} past />
              ))}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
