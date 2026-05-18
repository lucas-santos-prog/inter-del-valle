import { headers } from "next/headers";

import { auth } from "@/lib/auth";

import PublicHeaderContainer from "./PublicHeaderContainer";

export type UserType = {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  email: string;
  emailVerified: boolean;
  name: string;
  image?: string | null | undefined;
  role: string;
} | null;

export default async function Header() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session)
    return (
      <header className="">
        <PublicHeaderContainer user={null} />
      </header>
    );

  const user = session.user;

  return (
    <header className="">
      <PublicHeaderContainer user={user} />
    </header>
  );
}
