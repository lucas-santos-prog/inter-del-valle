import AdminPageClientContentSection from "@/components/website/sections/admin-app/AdminPageClientContentSection";
import { headers } from "next/headers";

export default async function AdminAppHomePage() {
  const membersRequest = await fetch("http://localhost:3000/api/users", {
    method: "GET",
    headers: await headers(),
    cache: "no-store",
  });

  const membersResponse = await membersRequest.json();

  return <AdminPageClientContentSection members={membersResponse.users} />;
}
