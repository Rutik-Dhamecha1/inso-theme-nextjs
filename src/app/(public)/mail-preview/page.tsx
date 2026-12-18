import type { Metadata } from "next";
import { MailPreviewClient } from "@/components/MailPreviewClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Email Preview - Inso Theme",
};

export default function MailPreviewPage() {
  return <MailPreviewClient />;
}
