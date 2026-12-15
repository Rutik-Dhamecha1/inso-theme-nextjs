import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { AdminSettingsClient } from "@/components/AdminSettingsClient";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin");
  }
  if (session.userrole !== "admin") {
    redirect("/admin/dashboard");
  }
  return (
    <AdminSettingsClient
      username={session.username}
      userrole={session.userrole}
    />
  );
}

