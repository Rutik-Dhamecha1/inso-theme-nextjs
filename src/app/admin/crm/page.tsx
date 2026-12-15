import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { AdminCrmClient } from "@/components/AdminCrmClient";

export const dynamic = "force-dynamic";

export default async function AdminCrmPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin");
  }
  if (session.userrole !== "admin") {
    redirect("/admin/dashboard");
  }
  return (
    <AdminCrmClient username={session.username} userrole={session.userrole} />
  );
}

