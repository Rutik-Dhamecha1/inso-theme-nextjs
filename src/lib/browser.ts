export interface BrowserInfo {
  userAgent: string;
  name: string;
  version: string;
  platform: string;
}

export function getBrowserInfo(userAgent: string): BrowserInfo {
  const ua = userAgent || "";
  let bname = "Unknown";
  let platform = "Unknown";
  let version = "?";
  let ub = "";

  if (/windows phone/i.test(ua)) {
    platform = "Windows Phone";
  } else if (/android/i.test(ua)) {
    platform = "Android";
  } else if (/iphone/i.test(ua)) {
    platform = "iPhone (iOS)";
  } else if (/ipad/i.test(ua)) {
    platform = "iPad (iPadOS)";
  } else if (/ipod/i.test(ua)) {
    platform = "iPod (iOS)";
  } else if (/cros/i.test(ua)) {
    platform = "Chrome OS";
  } else if (/macintosh|mac os x/i.test(ua)) {
    platform = "macOS";
  } else if (/linux/i.test(ua)) {
    platform = "Linux";
  } else if (/windows|win32/i.test(ua)) {
    platform = "Windows";
  }

  if (/Edg/i.test(ua)) {
    bname = "Microsoft Edge";
    ub = "Edg";
  } else if (/OPR/i.test(ua)) {
    bname = "Opera";
    ub = "OPR";
  } else if (/SamsungBrowser/i.test(ua)) {
    bname = "Samsung Internet";
    ub = "SamsungBrowser";
  } else if (/Firefox/i.test(ua)) {
    bname = "Mozilla Firefox";
    ub = "Firefox";
  } else if (/Chrome/i.test(ua)) {
    bname = "Google Chrome";
    ub = "Chrome";
  } else if (/Safari/i.test(ua)) {
    bname = "Apple Safari";
    ub = "Version";
  } else if (/MSIE/i.test(ua) && !/Opera/i.test(ua)) {
    bname = "Internet Explorer";
    ub = "MSIE";
  } else if (/Trident/i.test(ua)) {
    bname = "Internet Explorer";
    ub = "rv";
  }

  if (ub) {
    const escaped = ub.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`${escaped}[/ ]+([0-9.|a-zA-Z._]+)`, "i");
    const match = ua.match(regex);
    if (match && match[1]) {
      version = match[1];
    }
  }

  return {
    userAgent: ua,
    name: bname,
    version,
    platform,
  };
}

export function getClientIP(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  const realIp = headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "127.0.0.1";
}

