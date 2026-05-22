"use client";

import { motion } from "framer-motion";
import {
  User,
  Phone,
  MapPin,
  Mail,
  Edit3,
  Save,
  X,
  Calendar,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Input } from "@/components/ui/input";

interface UserDTO {
  id: string;
  name: string;
  email: string;
  image?: string | null;
}

interface MemberDTO {
  id: string;
  userId: string;
  surname?: string | null;
  phone?: string | null;
  address?: string | null;
  postalCode?: string | null;
}

interface EventDTO {
  id: string;
  name: string;
  date: string;
  type: "RESENHA" | "AMISTOSO";
  finished: boolean;
}

interface AccountResponseDTO {
  user: UserDTO;
  member: MemberDTO | null;
  events: EventDTO[];
}

interface MemberForm {
  phone: string;
  address: string;
  postalCode: string;
  surname: string;
}

export function MyAccountClientSection() {
  const [user, setUser] = useState<UserDTO | null>(null);
  const [member, setMember] = useState<MemberDTO | null>(null);
  const [events, setEvents] = useState<EventDTO[]>([]);

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState<MemberForm>({
    phone: "",
    address: "",
    postalCode: "",
    surname: "",
  });

  useEffect(() => {
    async function load() {
      try {
        const response = await fetch("/api/account", {
          method: "GET",
          credentials: "include",
        });

        if (!response.ok) {
          throw new Error("Erro ao carregar dados da conta.");
        }

        const data: AccountResponseDTO = await response.json();

        setUser(data.user);
        setMember(data.member);
        setEvents(data.events);

        if (data.member) {
          setForm({
            phone: data.member.phone ?? "",
            address: data.member.address ?? "",
            postalCode: data.member.postalCode ?? "",
            surname: data.member.surname ?? "",
          });
        }
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  async function handleSave() {
    setSaving(true);

    try {
      const response = await fetch("/api/account/member", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Erro ao salvar dados do perfil.");
      }

      const data: { member: MemberDTO } = await response.json();

      setMember(data.member);
      setEditing(false);
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  const upcomingEvents = events.filter((event) => !event.finished);
  const pastEvents = events.filter((event) => event.finished);

  return (
    <>
      <section className="relative pt-32 pb-16 bg-secondary overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-secondary via-secondary/95 to-secondary" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-primary" />
              <span className="font-mono text-primary text-xs tracking-[0.4em] uppercase">
                Perfil
              </span>
              <span className="w-8 h-px bg-primary" />
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white">
              MINHA <span className="text-primary">CONTA</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-secondary-mid/50 border border-white/5 p-6 sm:p-8"
        >
          <div className="flex items-start justify-between mb-6">
            <h2 className="font-heading text-lg font-bold text-white tracking-wider uppercase flex items-center gap-2">
              <User size={16} className="text-primary" />
              Informações Pessoais
            </h2>

            {!editing ? (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="flex items-center gap-2 px-4 py-2 border border-primary/30 text-primary font-mono text-xs tracking-wider uppercase hover:bg-primary/10 transition-colors"
              >
                <Edit3 size={12} />
                Editar
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={saving}
                  className="flex items-center gap-2 px-4 py-2 bg-primary text-secondary font-mono text-xs tracking-wider uppercase hover:bg-white transition-colors disabled:opacity-50"
                >
                  <Save size={12} />
                  {saving ? "Salvando..." : "Salvar"}
                </button>

                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="flex items-center gap-2 px-3 py-2 border border-white/10 text-white/50 font-mono text-xs hover:border-white/30 transition-colors"
                >
                  <X size={12} />
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="font-mono text-gray-light/30 text-xs tracking-wider uppercase block mb-1.5">
                Nome
              </label>

              <div className="flex items-center gap-2 h-10 px-3 bg-secondary border border-white/5">
                <Mail size={14} className="text-primary/40" />
                <span className="text-white/60 font-body text-sm">
                  {user?.name ?? "—"}
                </span>
              </div>
            </div>

            <div>
              <label className="font-mono text-gray-light/30 text-xs tracking-wider uppercase block mb-1.5">
                Email
              </label>

              <div className="flex items-center gap-2 h-10 px-3 bg-secondary border border-white/5">
                <Mail size={14} className="text-primary/40" />
                <span className="text-white/60 font-body text-sm">
                  {user?.email ?? "—"}
                </span>
              </div>
            </div>

            <ProfileInput
              label="Apelido"
              value={form.surname}
              readValue={member?.surname}
              editing={editing}
              onChange={(value) =>
                setForm((state) => ({ ...state, surname: value }))
              }
            />

            <ProfileInput
              label="Telefone"
              value={form.phone}
              readValue={member?.phone}
              editing={editing}
              icon={<Phone size={14} className="text-primary/40" />}
              onChange={(value) =>
                setForm((state) => ({ ...state, phone: value }))
              }
            />

            <ProfileInput
              label="Endereço"
              value={form.address}
              readValue={member?.address}
              editing={editing}
              icon={<MapPin size={14} className="text-primary/40" />}
              onChange={(value) =>
                setForm((state) => ({ ...state, address: value }))
              }
            />

            <ProfileInput
              label="CEP"
              value={form.postalCode}
              readValue={member?.postalCode}
              editing={editing}
              onChange={(value) =>
                setForm((state) => ({ ...state, postalCode: value }))
              }
            />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/calendario#participar"
            className="group flex items-center justify-between gap-4 bg-primary p-6 hover:bg-white transition-colors duration-300"
          >
            <div>
              <p className="font-heading text-lg font-bold text-secondary tracking-wider uppercase">
                Quero Participar
              </p>
              <p className="font-body text-secondary/60 text-sm mt-1">
                Peça sua vaga em um evento
              </p>
            </div>

            <ChevronRight
              size={20}
              className="text-secondary group-hover:translate-x-1 transition-transform"
            />
          </Link>

          <Link
            href="/calendario"
            className="group flex items-center justify-between gap-4 bg-secondary-mid border border-white/5 p-6 hover:border-primary/30 transition-all"
          >
            <div>
              <p className="font-heading text-lg font-bold text-white tracking-wider uppercase">
                Ver Calendário
              </p>
              <p className="font-body text-gray-light/40 text-sm mt-1">
                Próximas resenhas e amistosos
              </p>
            </div>

            <ChevronRight
              size={20}
              className="text-primary/50 group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>

        {events.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-secondary-mid/50 border border-white/5 p-6 sm:p-8"
          >
            <h2 className="font-heading text-lg font-bold text-white tracking-wider uppercase flex items-center gap-2 mb-6">
              <Calendar size={16} className="text-primary" />
              Meus Eventos
            </h2>

            {upcomingEvents.length > 0 && (
              <EventList title="Próximos" events={upcomingEvents} />
            )}

            {pastEvents.length > 0 && (
              <EventList
                title="Histórico"
                events={pastEvents.slice(0, 5)}
                muted
              />
            )}
          </motion.div>
        )}
      </div>
    </>
  );
}

interface ProfileInputProps {
  label: string;
  value: string;
  readValue?: string | null;
  editing: boolean;
  icon?: React.ReactNode;
  onChange: (value: string) => void;
}

function ProfileInput({
  label,
  value,
  readValue,
  editing,
  icon,
  onChange,
}: ProfileInputProps) {
  return (
    <div>
      <label className="font-mono text-gray-light/30 text-xs tracking-wider uppercase block mb-1.5">
        {label}
      </label>

      {editing ? (
        <Input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="bg-secondary border-white/10 text-white placeholder:text-gray-light/20 focus:border-primary h-10 rounded-none font-body"
        />
      ) : (
        <div className="flex items-center gap-2 h-10 px-3 bg-secondary border border-white/5">
          {icon}
          <span className="text-white/60 font-body text-sm">
            {readValue || "—"}
          </span>
        </div>
      )}
    </div>
  );
}

function EventList({
  title,
  events,
  muted = false,
}: {
  title: string;
  events: EventDTO[];
  muted?: boolean;
}) {
  return (
    <div className="mb-6">
      <p className="font-mono text-primary/50 text-xs tracking-wider uppercase mb-3">
        {title}
      </p>

      <div className="space-y-2">
        {events.map((event) => (
          <Link
            key={event.id}
            href={`/evento/${event.id}`}
            className={`flex items-center gap-3 bg-secondary border-l-4 p-3 hover:bg-secondary-mid/50 transition-all ${
              muted
                ? "opacity-60 hover:opacity-100 border-white/10"
                : "border-primary"
            }`}
          >
            <span className="font-mono text-[10px] tracking-wider uppercase px-2 py-0.5 bg-primary/20 text-primary">
              {event.type}
            </span>

            <span className="font-heading text-sm font-bold text-white flex-1 uppercase">
              {event.name}
            </span>

            <span className="font-mono text-gray-light/30 text-xs">
              {event.date}
            </span>

            <ChevronRight size={14} className="text-primary/30" />
          </Link>
        ))}
      </div>
    </div>
  );
}
