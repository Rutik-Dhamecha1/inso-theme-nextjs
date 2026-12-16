import { Montserrat } from "next/font/google";
import "@/styles/admin/bootstrap.min.css";
import "@/styles/admin/animation.css";
import "@/styles/admin/components-md.min.css";
import "@/styles/admin/plugins-md.min.css";
import "@/styles/admin/font-awesome.css";
import "@/styles/admin/admin.css";
import "@/styles/admin/theme.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      id="admin-root"
      className={`admin-root ${montserrat.className} ${montserrat.variable}`}
    >
      {children}
    </div>
  );
}
