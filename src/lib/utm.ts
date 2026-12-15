"use client";

export interface UtmFields {
  USOURCE: string;
  UMEDIUM: string;
  UCAMPAIGN: string;
  UCONTENT: string;
  UTERM: string;
  IUSOURCE: string;
  IUMEDIUM: string;
  IUCAMPAIGN: string;
  IUCONTENT: string;
  IUTERM: string;
  IREFERRER: string;
  LREFERRER: string;
  ILANDPAGE: string;
  VISITS: string;
  tracker_code: string;
  gclid: string;
}

const COOKIE_PREFIX = "_uc_";

function readCookie(name: string): string {
  if (typeof document === "undefined") return "";
  const key = `${COOKIE_PREFIX}${name}=`;
  const parts = document.cookie.split(";");
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(key)) {
      return decodeURIComponent(trimmed.substring(key.length));
    }
  }
  return "";
}

function writeCookie(name: string, value: string, days = 365): void {
  if (typeof document === "undefined") return;
  const d = new Date();
  d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${COOKIE_PREFIX}${name}=${encodeURIComponent(
    value
  )}; expires=${d.toUTCString()}; path=/`;
}

function getQueryParam(name: string): string {
  if (typeof window === "undefined") return "";
  const params = new URLSearchParams(window.location.search);
  return params.get(name) || "";
}

export function initUtmTracking(): void {
  if (typeof window === "undefined") return;

  const utmKeys = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
  ];

  // Initial referrer & landing page (write once)
  if (!readCookie("initial_referrer")) {
    writeCookie("initial_referrer", document.referrer || "direct");
  }
  writeCookie("last_referrer", document.referrer || "direct");
  if (!readCookie("initial_landing_page")) {
    writeCookie("initial_landing_page", window.location.href);
  }

  // Visits counter
  const visits = parseInt(readCookie("visits") || "0", 10) + 1;
  writeCookie("visits", String(visits));

  // Initial UTM params (write once)
  for (const key of utmKeys) {
    const val = getQueryParam(key);
    if (val) {
      writeCookie(key, val);
      if (!readCookie(`i_${key}`)) {
        writeCookie(`i_${key}`, val);
      }
    }
  }

  const gclid = getQueryParam("gclid");
  if (gclid) writeCookie("gclid", gclid);
  const trackerCode = getQueryParam("tracker_code");
  if (trackerCode) writeCookie("tracker_code", trackerCode);
}

export function getUtmFields(): UtmFields {
  return {
    USOURCE: getQueryParam("utm_source") || readCookie("utm_source"),
    UMEDIUM: getQueryParam("utm_medium") || readCookie("utm_medium"),
    UCAMPAIGN: getQueryParam("utm_campaign") || readCookie("utm_campaign"),
    UCONTENT: getQueryParam("utm_content") || readCookie("utm_content"),
    UTERM: getQueryParam("utm_term") || readCookie("utm_term"),
    IUSOURCE: readCookie("i_utm_source"),
    IUMEDIUM: readCookie("i_utm_medium"),
    IUCAMPAIGN: readCookie("i_utm_campaign"),
    IUCONTENT: readCookie("i_utm_content"),
    IUTERM: readCookie("i_utm_term"),
    IREFERRER: readCookie("initial_referrer") || "direct",
    LREFERRER: readCookie("last_referrer") || "direct",
    ILANDPAGE: readCookie("initial_landing_page"),
    VISITS: readCookie("visits") || "1",
    tracker_code: getQueryParam("tracker_code") || readCookie("tracker_code"),
    gclid: getQueryParam("gclid") || readCookie("gclid"),
  };
}

/**
 * Dynamically appends UTM hidden inputs to all <form> elements in DOM
 * matching the UtmForm behavior in inso-theme all-js.php.
 */
export function attachUtmToForms(): void {
  if (typeof document === "undefined") return;
  const utm = getUtmFields();
  const fields: [string, string][] = [
    ["USOURCE", utm.USOURCE],
    ["UMEDIUM", utm.UMEDIUM],
    ["UCAMPAIGN", utm.UCAMPAIGN],
    ["UCONTENT", utm.UCONTENT],
    ["UTERM", utm.UTERM],
    ["IREFERRER", utm.IREFERRER],
    ["LREFERRER", utm.LREFERRER],
    ["ILANDPAGE", utm.ILANDPAGE],
    ["VISITS", utm.VISITS],
  ];

  const forms = document.querySelectorAll("form");
  forms.forEach((form) => {
    const taggedForm = form as HTMLFormElement & { _utm_tagged?: boolean };
    if (taggedForm._utm_tagged) return;
    taggedForm._utm_tagged = true;

    for (const [name, value] of fields) {
      if (!form.querySelector(`input[name="${name}"]`)) {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = name;
        input.value = value || "";
        form.appendChild(input);
      }
    }
  });
}
