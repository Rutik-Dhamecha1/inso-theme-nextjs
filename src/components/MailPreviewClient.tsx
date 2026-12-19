"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface MailPreviewItem {
  subject: string;
  body: string;
}

interface MailPreview {
  // Legacy shape (kept for backward compatibility with anything that may
  // still store the old single-object format).
  subject?: string;
  body?: string;
  // Current shape: admin/BCC preview always present, user preview only
  // present when the "Send Thank You Email To User" setting is enabled.
  bcc?: MailPreviewItem;
  user?: MailPreviewItem | null;
}

function MailPreviewBlock({
  title,
  item,
}: {
  title: string;
  item: MailPreviewItem;
}) {
  return (
    <div style={{ marginBottom: 40 }}>
      <h2 style={{ fontSize: 16, marginBottom: 12 }}>{title}</h2>
      <p style={{ marginBottom: 16 }}>
        <strong>Subject:</strong> {item.subject}
      </p>
      <div
        style={{
          border: "1px solid #e7e7e7",
          borderRadius: 12,
          overflow: "hidden",
        }}
        dangerouslySetInnerHTML={{ __html: item.body }}
      />
    </div>
  );
}

export function MailPreviewClient() {
  const router = useRouter();
  const [preview, setPreview] = useState<MailPreview | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    document.documentElement.classList.remove("is-active", "insomenu-active");
    document.body.classList.remove("insomenu-active");

    try {
      const raw = sessionStorage.getItem("mailPreview");
      if (raw) {
        setPreview(JSON.parse(raw));
      }
    } catch {
      setPreview(null);
    } finally {
      setLoaded(true);
    }
  }, []);

  if (!loaded) return null;

  // Support both the current { bcc, user } shape and the legacy
  // { subject, body } shape so nothing breaks if an old preview object is
  // still sitting in sessionStorage from before this change.
  const bccPreview: MailPreviewItem | null =
    preview?.bcc ?? (preview?.subject && preview?.body
      ? { subject: preview.subject, body: preview.body }
      : null);
  const userPreview: MailPreviewItem | null = preview?.user ?? null;

  if (!preview || !bccPreview) {
    return (
      <div className="container" style={{ padding: "64px 16px", textAlign: "center" }}>
        <h1>No Email Preview Available</h1>
        <p>Submit the enquiry form in test mode to see a preview here.</p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => router.push("/")}
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: "48px 16px" }}>
      <MailPreviewBlock title="BCC Preview (Admin Notification)" item={bccPreview} />
      {userPreview ? (
        <MailPreviewBlock title="User Preview (Thank You Email)" item={userPreview} />
      ) : null}
      <div style={{ marginTop: 24 }}>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => router.push("/")}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
