import "@/styles/public/base.css";
import "@splidejs/splide/css";
import "@/styles/public/custom.css";
import "@/styles/public/responsive.css";
import { PublicScripts } from "@/components/PublicScripts";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {children}
      <PublicScripts />
    </>
  );
}
