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
import { IMember } from "@/shared/types/members";
import Link from "next/link";
import { Eye } from "lucide-react";

export default function AdminUsersTableCard({
  members,
}: {
  members: IMember[];
}) {
  return (
    <Card className="col-span-3 w-full p-4">
      <CardHeader>
        <CardTitle className="text-lg tracking-wider">Usuários</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* create an individual compoenent to this table */}
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="capitalize text-foreground/80">
                nome
              </TableHead>
              <TableHead className="capitalize text-foreground/80">
                telefone
              </TableHead>
              <TableHead className="capitalize text-foreground/80">
                endereço
              </TableHead>
              <TableHead className="capitalize text-foreground/80">
                data de nascimento
              </TableHead>
              <TableHead className="capitalize">ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {members.map((member: IMember) => (
              <TableRow key={member.id}>
                <TableCell className="capitalize">{member.surname}</TableCell>
                <TableCell>
                  {member.phone
                    ? member.phone
                        .replace(/\D/g, "")
                        .replace(/^(\d{2})(9)(\d{4})(\d{4})$/, "($1) $2 $3-$4")
                    : "Não informado"}
                </TableCell>
                <TableCell className="capitalize">
                  {member.address} - CEP: {member.postalCode}
                </TableCell>

                <TableCell>
                  {new Date(member.birthDate).toLocaleDateString("pt-BR", {
                    timeZone: "UTC",
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </TableCell>
                <TableCell>
                  <Link href={`/admin-app/users/${member.id}`}>
                    <Eye />
                  </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {/* implementar a lógica desta paginação */}
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive>
                2
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">3</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </CardContent>
    </Card>
  );
}
