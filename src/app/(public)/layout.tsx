import "@/styles/public/base.css";
import "@splidejs/splide/css";
import "@/styles/public/fonts.css";
import "@/styles/public/global.css";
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
