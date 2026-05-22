import AdminUsersTableCard from "@/components/website/cards/AdminUsersTableCard";
import { IMember } from "@/shared/types/members";

export default function AdminUsersPageClientContainerSection({
  members,
}: {
  members: IMember[];
}) {
  return (
    <div className="w-full grid grid-cols-3 gap-4 p-6">
      <AdminUsersTableCard members={members} />
    </div>
  );
}
