"use client";

import { useEffect } from "react";

export function TrackingHtml({ html }: { html?: string }) {
  useEffect(() => {
    if (!html) return;
    const container = document.createElement("div");
    container.innerHTML = html;
    const scripts = Array.from(container.querySelectorAll("script"));
    const appended: HTMLScriptElement[] = [];

    for (const oldScript of scripts) {
      const newScript = document.createElement("script");
      for (const attr of Array.from(oldScript.attributes)) {
        newScript.setAttribute(attr.name, attr.value);
      }
      if (oldScript.textContent) {
        newScript.textContent = oldScript.textContent;
      }
      document.head.appendChild(newScript);
      appended.push(newScript);
    }

    return () => {
      for (const s of appended) {
        s.remove();
      }
    };
  }, [html]);

  if (!html) return null;
  const nonScriptHtml = html.replace(/<script[\s\S]*?<\/script>/gi, "");
  if (!nonScriptHtml.trim()) return null;

  return <div dangerouslySetInnerHTML={{ __html: nonScriptHtml }} />;
}

