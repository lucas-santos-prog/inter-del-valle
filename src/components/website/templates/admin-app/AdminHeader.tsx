import { Bell, Search, Settings } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Link from "next/link";
import AdminStatusBadge from "./AdminStatusBadge";

type Props = { title: string; breadcrumb?: string; action?: React.ReactNode };
export type Notification = {
  id: string;
  title: string;
  description: string;
  date: string;
  status: "PENDING" | "READ" | "APPROVED" | "REJECTED";
  type: "PLAYER_REQUEST" | "EVENT" | "SYSTEM";
  userId?: string;
};

export const mockNotifications: Notification[] = [
  {
    id: "n1",
    title: "Nova solicitação de jogador",
    description: "Diego Ramirez solicitou se tornar jogador.",
    date: "2026-05-18",
    status: "PENDING",
    type: "PLAYER_REQUEST",
    userId: "u2",
  },
  {
    id: "n2",
    title: "Solicitação aprovada",
    description: "Carlos Mendes foi aprovado como jogador.",
    date: "2026-05-10",
    status: "APPROVED",
    type: "PLAYER_REQUEST",
    userId: "u1",
  },
  {
    id: "n3",
    title: "Evento próximo",
    description: "Amistoso Anhangabaú em 25/05.",
    date: "2026-05-20",
    status: "PENDING",
    type: "EVENT",
  },
];

export default async function AdminHeader({
  title,
  breadcrumb,
  action,
}: Props) {
  const request = await fetch("/api/account");
  const data = await request.json();

  const user = data.user;

  const pending = mockNotifications.filter(
    (n) => n.status === "PENDING",
  ).length;
  const initials = (user?.name || "AD")
    .split(" ")
    .map((s: any) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header className="sticky top-0 z-20 bg-card/80 backdrop-blur border-b border-border">
      <div className="flex items-center gap-4 px-6 py-4">
        <div className="flex-1 min-w-0">
          {breadcrumb && (
            <p className="text-xs text-muted-foreground mb-0.5">{breadcrumb}</p>
          )}
          <h1 className="text-xl font-bold text-foreground truncate">
            {title}
          </h1>
        </div>
        <div className="hidden md:flex items-center gap-2 bg-muted/60 rounded-full px-4 py-2 w-72">
          <Search className="w-4 h-4 text-muted-foreground" />
          <Input
            className="border-0 bg-transparent shadow-none focus-visible:ring-0 h-7 px-0"
            placeholder="Buscar..."
          />
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full relative"
            >
              <Bell className="w-5 h-5" />
              {pending > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-destructive" />
              )}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Notificações</DialogTitle>
            </DialogHeader>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {mockNotifications.map((n) => (
                <Link
                  key={n.id}
                  href={`/admin-app/notifications/${n.id}`}
                  className="block p-3 rounded-xl border border-border hover:bg-accent transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold text-sm">{n.title}</p>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {n.description}
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-1">
                        {n.date}
                      </p>
                    </div>
                    <AdminStatusBadge value={n.status} />
                  </div>
                </Link>
              ))}
            </div>
          </DialogContent>
        </Dialog>

        <Button variant="ghost" size="icon" className="rounded-full">
          <Settings className="w-5 h-5" />
        </Button>

        {action}

        <Avatar className="rounded-2xl">
          <AvatarFallback className="bg-primary text-primary-foreground rounded-2xl">
            {initials}
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
