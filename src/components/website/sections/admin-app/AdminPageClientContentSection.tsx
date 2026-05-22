"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { cn } from "@/lib/utils";
import { ArrowUpRight, LucideIcon } from "lucide-react";
import { IMember } from "@/shared/types/members";
import { Button } from "@/components/ui/button";
import Link from "next/link";
type Props = {
  label: string;
  value: string | number;
  trend?: string;
  icon?: LucideIcon;
  variant?: "default" | "primary";
};

export default function AdminPageClientContentSection({
  members,
}: {
  members: IMember[];
}) {
  return (
    <div className="w-full grid grid-cols-3 gap-4 p-6">
      {/* users count card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg tracking-wider">
            Usuários do sistema
          </CardTitle>
        </CardHeader>
        <CardContent className="relative min-h-44 h-full">
          <h3 className=" flex gap-4 items-start">
            <span className="text-4xl font-heading">{members.length}</span>{" "}
            usuários cadastrados no sistema
          </h3>
          <Button asChild className="absolute bottom-4">
            <Link href="/admin-app/users">ver tudo</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
