import AdminUsersPageClientContainerSection from "@/components/website/sections/admin-app/users-page/AdminUsersPageClientContainerSection";
import { headers } from "next/headers";
const membersRequest = await fetch("http://localhost:3000/api/users", {
  method: "GET",
  headers: await headers(),
  cache: "no-store",
});

const membersResponse = await membersRequest.json();

export default function AdminAppUsersPage() {
  return (
    <AdminUsersPageClientContainerSection members={membersResponse.users} />
  );
}
