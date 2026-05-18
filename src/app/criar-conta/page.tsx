import CreateAccountClientSection from "@/components/website/sections/CreateAccountSection";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function CreateAccountPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (session) redirect("/");
  return (
    <div className="min-h-screen bg-linear-to-br from-secondary/10 via-background to-primary/10 flex items-center justify-center p-4">
      <CreateAccountClientSection />
    </div>
  );
}
