// // src/components/website/sections/calendario-client-section.tsx

// "use client";

// import { useEffect } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { motion } from "framer-motion";
// import {
//   Calendar,
//   MapPin,
//   Clock,
//   Users,
//   ChevronRight,
// } from "lucide-react";

// import { CountdownTimer } from "@/components/website/countdown-timer";
// import { ContactForm } from "@/components/website/forms/";

// type EventType = "RESENHA" | "AMISTOSO";

// export interface CalendarEvent {
//   id: string;
//   name: string;
//   description?: string;
//   date: string;
//   hour?: string;
//   address?: string;
//   type: EventType;
//   finished: boolean;
// }

// interface CalendarioClientSectionProps {
//   events: CalendarEvent[];
// }

// const LOGO = "/images/inter-del-valle-logo.png";

// const nextResenhaDate = new Date();
// nextResenhaDate.setDate(nextResenhaDate.getDate() + 3);
// nextResenhaDate.setHours(19, 0, 0, 0);

// export function CalendarioClientSection({
//   events,
// }: CalendarioClientSectionProps) {
//   useEffect(() => {
//     if (window.location.hash === "#participar") {
//       setTimeout(() => {
//         const el = document.getElementById("participar");
//         if (el) el.scrollIntoView({ behavior: "smooth" });
//       }, 300);
//     }
//   }, []);

//   const upcoming = events.filter((event) => !event.finished);
//   const finished = events.filter((event) => event.finished);

//   return (
//     <>
//       <section className="relative overflow-hidden pt-32 pb-20">
//         <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy/95 to-navy" />

//         <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//           >
//             <div className="mb-4 flex items-center justify-center gap-3">
//               <span className="h-px w-8 bg-orange" />
//               <span className="font-mono text-xs uppercase tracking-[0.4em] text-orange">
//                 Agenda & Contato
//               </span>
//               <span className="h-px w-8 bg-orange" />
//             </div>

//             <h1 className="font-heading text-5xl font-bold leading-tight text-white sm:text-7xl">
//               CALENDÁRIO
//             </h1>
//           </motion.div>
//         </div>
//       </section>

//       <section className="border-y border-white/5 bg-navy-mid/50 py-16">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="flex flex-col items-center justify-between gap-8 lg:flex-row"
//           >
//             <div>
//               <div className="mb-2 flex items-center gap-3">
//                 <Clock size={16} className="text-orange" />
//                 <span className="font-mono text-xs uppercase tracking-[0.4em] text-orange">
//                   Próxima Resenha
//                 </span>
//               </div>

//               <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
//                 CONTAGEM <span className="text-orange">REGRESSIVA</span>
//               </h2>

//               <p className="mt-2 font-body text-sm text-gray-light/40">
//                 7 minutos. 2 gols. A sua vez está chegando.
//               </p>
//             </div>

//             <CountdownTimer targetDate={nextResenhaDate.toISOString()} />
//           </motion.div>
//         </div>
//       </section>

//       <section className="py-20 sm:py-28">
//         <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="mb-16 text-center"
//           >
//             <span className="font-mono text-xs uppercase tracking-[0.4em] text-orange">
//               Próximos Eventos
//             </span>

//             <h2 className="mt-4 font-heading text-4xl font-bold text-white sm:text-5xl">
//               AGENDA
//             </h2>
//           </motion.div>

//           <div className="space-y-4">
//             {upcoming.length === 0 && (
//               <p className="py-10 text-center font-body text-gray-light/30">
//                 Nenhum evento agendado.
//               </p>
//             )}

//             {upcoming.map((event, index) => (
//               <EventCard key={event.id} event={event} index={index} />
//             ))}

//             {finished.length > 0 && (
//               <>
//                 <div className="pb-4 pt-8">
//                   <span className="font-mono text-xs uppercase tracking-[0.4em] text-gray-light/30">
//                     Eventos Passados
//                   </span>
//                 </div>

//                 {finished.map((event, index) => (
//                   <EventCard
//                     key={event.id}
//                     event={event}
//                     index={index}
//                     past
//                   />
//                 ))}
//               </>
//             )}
//           </div>
//         </div>
//       </section>

//       <section id="participar" className="bg-navy-mid/50 py-20 sm:py-28">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
//             <motion.div
//               initial={{ opacity: 0, x: -40 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//             >
//               <Image
//                 src={LOGO}
//                 alt="Inter del Valle"
//                 width={80}
//                 height={80}
//                 className="mb-6"
//               />

//               <span className="mb-4 block font-mono text-xs uppercase tracking-[0.4em] text-orange">
//                 Junte-se a Nós
//               </span>

//               <h2 className="mb-6 font-heading text-4xl font-bold leading-tight text-white sm:text-5xl">
//                 QUERO
//                 <br />
//                 <span className="text-orange">PARTICIPAR</span>
//               </h2>

//               <p className="mb-8 font-body text-lg leading-relaxed text-gray-light/60">
//                 Preencha o formulário e entraremos em contato com todas as
//                 informações sobre como participar das resenhas semanais ou do
//                 time oficial.
//               </p>

//               <div className="space-y-4">
//                 {[
//                   {
//                     icon: Users,
//                     text: "Aberto para todos os níveis de habilidade",
//                   },
//                   {
//                     icon: Calendar,
//                     text: "Resenhas toda quinta-feira às 19h",
//                   },
//                   {
//                     icon: MapPin,
//                     text: "São Paulo, SP",
//                   },
//                 ].map((item, index) => (
//                   <div key={index} className="flex items-center gap-3">
//                     <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-orange/20 bg-orange/10">
//                       <item.icon size={18} className="text-orange" />
//                     </div>

//                     <span className="font-body text-sm text-gray-light/50">
//                       {item.text}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>

//             <motion.div
//               initial={{ opacity: 0, x: 40 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               className="border border-white/5 bg-navy-mid p-6 sm:p-8"
//             >
//               <ContactForm />
//             </motion.div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

// interface EventCardProps {
//   event: CalendarEvent;
//   index: number;
//   past?: boolean;
// }

// function EventCard({ event, index, past = false }: EventCardProps) {
//   const isResenha = event.type === "RESENHA";
//   const borderColor = isResenha ? "border-orange" : "border-white/20";
//   const opacity = past ? "opacity-60" : "";

//   return (
//     <motion.div
//       initial={{ opacity: 0, x: -20 }}
//       whileInView={{ opacity: 1, x: 0 }}
//       viewport={{ once: true }}
//       transition={{ delay: index * 0.05 }}
//     >
//       <Link
//         href={`/eventos/${event.id}`}
//         className={`group block border-l-4 bg-navy p-6 transition-all duration-300 hover:bg-navy-mid/50 ${borderColor} ${opacity}`}
//       >
//         <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
//           <div className="flex-1">
//             <div className="mb-2 flex items-center gap-2">
//               <span
//                 className={`px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
//                   isResenha
//                     ? "bg-orange/20 text-orange"
//                     : "bg-white/10 text-white/60"
//                 }`}
//               >
//                 {event.type}
//               </span>

//               {event.finished && (
//                 <span className="bg-green-500/20 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-green-400">
//                   Finalizado
//                 </span>
//               )}

//               <span className="ml-auto flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-orange/40 transition-colors group-hover:text-orange">
//                 Ver detalhes <ChevronRight size={10} />
//               </span>
//             </div>

//             <h3 className="font-heading text-xl font-bold uppercase tracking-wider text-white">
//               {event.name}
//             </h3>

//             {event.description && (
//               <p className="mt-2 font-body text-sm text-gray-light/40">
//                 {event.description}
//               </p>
//             )}
//           </div>

//           <div className="flex flex-shrink-0 flex-col gap-2 sm:text-right">
//             {event.date && (
//               <div className="flex items-center gap-2 sm:justify-end">
//                 <Calendar size={14} className="text-orange/60" />
//                 <span className="font-mono text-xs text-gray-light/50">
//                   {event.date}
//                 </span>
//               </div>
//             )}

//             {event.hour && (
//               <div className="flex items-center gap-2 sm:justify-end">
//                 <Clock size={14} className="text-orange/60" />
//                 <span className="font-mono text-xs text-gray-light/50">
//                   {event.hour}
//                 </span>
//               </div>
//             )}

//             {event.address && (
//               <div className="flex items-center gap-2 sm:justify-end">
//                 <MapPin size={14} className="text-orange/60" />
//                 <span className="font-mono text-xs text-gray-light/50">
//                   {event.address}
//                 </span>
//               </div>
//             )}
//           </div>
//         </div>
//       </Link>
//     </motion.div>
//   );
// }
