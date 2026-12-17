import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { AdminBannersClient } from "@/components/AdminBannersClient";

export const dynamic = "force-dynamic";

export default async function AdminBannersPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin");
  }
  if (session.userrole !== "admin") {
    redirect("/admin/dashboard");
  }
  return (
    <AdminBannersClient
      username={session.username}
      userrole={session.userrole}
    />
  );
}

