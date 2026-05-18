import { headers } from "next/headers";
import PublicHeaderContainer from "./PublicHeaderContainer";

import { auth } from "@/lib/auth";

export default async function PublicHeader() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) return;

  const user = session.user;

  return <PublicHeaderContainer user={user} />;
}
