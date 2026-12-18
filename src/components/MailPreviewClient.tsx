"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface MailPreview {
  subject: string;
  body: string;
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

  if (!preview) {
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
      <p style={{ marginBottom: 24 }}>
        <strong>Subject:</strong> {preview.subject}
      </p>
      <div
        style={{
          border: "1px solid #e7e7e7",
          borderRadius: 12,
          overflow: "hidden",
        }}
        dangerouslySetInnerHTML={{ __html: preview.body }}
      />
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
