import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import AdminSidebar from "@/components/website/templates/admin-app/AdminSidebar";
import type { ReactNode } from "react";
import { redirect } from "next/navigation";

export default async function AdminAppTemplate({
  children,
}: {
  children: ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/not-found.tsx");
  }

  return (
    <>
      <main className="flex overflow-y-hidden">
        <AdminSidebar />
        <div className="h-screen w-full">{children}</div>
      </main>
    </>
  );
}
