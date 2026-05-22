import React from "react";

import {
  LayoutDashboard,
  Users,
  Calendar,
  Shield,
  UserCircle,
  Trophy,
  Bell,
  LogOut,
} from "lucide-react";
import Link from "next/link";

const items = [
  { to: "/admin-app", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin-app/users", label: "Usuários", icon: Users },
  { to: "/admin-app/events", label: "Eventos", icon: Calendar },
  { to: "/admin-app/adversaries", label: "Adversários", icon: Shield },
  { to: "/admin-app/players", label: "Jogadores", icon: UserCircle },
  { to: "/admin-app/matches", label: "Partidas", icon: Trophy },
  { to: "/admin-app/notifications", label: "Notificações", icon: Bell },
];
export default function AdminSidebar() {
  return (
    <aside className="hidden md:flex flex-col w-64 shrink-0 bg-sidebar border-r border-sidebar-border min-h-screen sticky top-0 p-4">
      <div className="flex items-center gap-3 px-2 py-4 mb-4">
        <div className="w-10 h-10 rounded-2xl bg-primary text-primary-foreground grid place-items-center font-black">
          IDV
        </div>
        <div>
          <p className="font-bold text-sm leading-tight text-foreground">
            Inter Del Valle
          </p>
          <p className="text-xs text-muted-foreground">Admin Panel</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1">
        {items.map((it, index) => (
          <Link
            key={index}
            href={it.to}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors"
          >
            <it.icon className="w-4 h-4" />
            {it.label}
          </Link>
        ))}
      </nav>
      <button
        // onClick={logout}
        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:bg-sidebar-accent hover:text-foreground transition-colors"
      >
        <LogOut className="w-4 h-4" /> Sair
      </button>
    </aside>
  );
}
