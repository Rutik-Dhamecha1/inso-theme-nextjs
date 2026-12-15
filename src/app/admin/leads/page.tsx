import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { AdminLeadsClient } from "@/components/AdminLeadsClient";

export const dynamic = "force-dynamic";

export default async function AdminLeadsPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin");
  }
  return (
    <AdminLeadsClient
      username={session.username}
      userrole={session.userrole}
    />
  );
}

