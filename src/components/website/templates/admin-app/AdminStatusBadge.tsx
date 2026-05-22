import { cn } from "@/lib/utils";

const map: Record<string, { label: string; classes: string }> = {
  ACTIVE: {
    label: "Ativo",
    classes: "bg-success/10 text-success border-success/20",
  },
  INACTIVE: {
    label: "Inativo",
    classes: "bg-muted text-muted-foreground border-border",
  },
  PENDING: {
    label: "Pendente",
    classes: "bg-warning/10 text-warning border-warning/20",
  },
  APPROVED: {
    label: "Aprovado",
    classes: "bg-success/10 text-success border-success/20",
  },
  REJECTED: {
    label: "Rejeitado",
    classes: "bg-destructive/10 text-destructive border-destructive/20",
  },
  READ: {
    label: "Lida",
    classes: "bg-muted text-muted-foreground border-border",
  },
  SCHEDULED: {
    label: "Agendado",
    classes: "bg-secondary text-secondary-foreground border-secondary",
  },
  IN_PROGRESS: {
    label: "Em jogo",
    classes: "bg-warning/10 text-warning border-warning/20",
  },
  FINISHED: {
    label: "Encerrado",
    classes: "bg-muted text-muted-foreground border-border",
  },
  CANCELED: {
    label: "Cancelado",
    classes: "bg-destructive/10 text-destructive border-destructive/20",
  },
  INJURED: {
    label: "Lesionado",
    classes: "bg-warning/10 text-warning border-warning/20",
  },
  SUSPENDED: {
    label: "Suspenso",
    classes: "bg-destructive/10 text-destructive border-destructive/20",
  },
  ADMIN: {
    label: "Admin",
    classes: "bg-primary/10 text-primary border-primary/20",
  },
  MEMBER: {
    label: "Membro",
    classes: "bg-secondary text-secondary-foreground border-secondary",
  },
  USER: {
    label: "Usuário",
    classes: "bg-muted text-muted-foreground border-border",
  },
  RESENHA: {
    label: "Resenha",
    classes: "bg-accent text-accent-foreground border-accent",
  },
  AMISTOSO: {
    label: "Amistoso",
    classes: "bg-primary/10 text-primary border-primary/20",
  },
  NONE: { label: "—", classes: "bg-muted text-muted-foreground border-border" },
};

export default function AdminStatusBadge({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const cfg = map[value] || {
    label: value,
    classes: "bg-muted text-muted-foreground border-border",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border",
        cfg.classes,
        className,
      )}
    >
      {cfg.label}
    </span>
  );
}
