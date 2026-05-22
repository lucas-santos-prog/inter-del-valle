import AdminHeader from "./AdminHeader";
import { ReactNode } from "react";

type Props = {
  title: string;
  breadcrumb?: string;
  action?: ReactNode;
  children: ReactNode;
};

export default function AdminPageShell({
  title,
  breadcrumb,
  action,
  children,
}: Props) {
  return (
    <div className="flex-1 min-w-0">
      <AdminHeader title={title} breadcrumb={breadcrumb} action={action} />
      <main className="p-6 space-y-6">{children}</main>
    </div>
  );
}
