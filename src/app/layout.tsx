import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inso Theme",
  description: "Inso Theme Microsite",
  icons: {
    icon: [
      { url: "/favicon/favicon.ico" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/favicon/apple-icon-180x180.png", sizes: "180x180" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html dir="ltr" lang="en-US" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
