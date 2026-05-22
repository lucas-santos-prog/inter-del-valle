import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { headers } from "next/headers";
import Image from "next/image";
interface IUser {
  id: string;
  email: string;
  image: string | null;
}
export default async function AdminAppUserPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const request = await fetch(`http://localhost:3000/api/users/${id}`, {
    method: "GET",
    headers: await headers(),
    cache: "no-store",
  });

  const response = await request.json();
  const user = response.user;
  const userMember = response.member;

  return (
    <div className="grid grid-cols-3 gap-6 p-6">
      <Card className="col-span-1">
        <CardHeader>
          <CardTitle className="text-3xl tracking-wider uppercase text-center">
            {user.name}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex justify-center">
          {user.image ? (
            <div className="relative aspect-square h-44 w-44 rounded-full">
              <Image
                src={user.image}
                alt={`Foto de perfil de ${user.name}`}
                fill
                className="object-cover object-top rounded-full"
              />
            </div>
          ) : (
            <Avatar className="h-44 aspect-square w-44">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          )}
        </CardContent>
      </Card>
      <Card className="col-span-2">
        <CardHeader>
          <CardTitle className="text-3xl tracking-wider uppercase">
            informações pessoais
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            <li>
              <span className="font-bold capitalize">email de contato:</span>{" "}
              <span>{user.email}</span>
            </li>
            <li>
              <span className="font-bold capitalize">telefone de contato:</span>{" "}
              <span>{userMember.phone}</span>
            </li>
            <li>
              <span className="font-bold capitalize">endereço:</span>{" "}
              <span>
                {userMember.address} - CEP: {userMember.postalCode}
              </span>
            </li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-3xl tracking-wider">{user.name}</CardTitle>
        </CardHeader>
      </Card>
    </div>
  );
}
