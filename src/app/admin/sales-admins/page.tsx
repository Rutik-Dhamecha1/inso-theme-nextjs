import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { AdminSalesAdminsClient } from "@/components/AdminSalesAdminsClient";

export const dynamic = "force-dynamic";

export default async function AdminSalesAdminsPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin");
  }
  if (session.userrole !== "admin") {
    redirect("/admin/dashboard");
  }
  return (
    <AdminSalesAdminsClient
      username={session.username}
      userrole={session.userrole}
    />
  );
}

