import { ensureSeeded } from "./seed";
import { Setting, ISetting } from "@/models";

export type SiteSettingsMap = Record<string, string>;

const FALLBACK_SETTINGS: SiteSettingsMap = {
  sitename: "insomniacs",
  utmsource: "insomniacs",
  url: process.env.NEXT_PUBLIC_SITE_URL || "/",
  site: "live",
  mode: "live",
  companyname: "insomniacs",
  corporatesiteurl: "https://insomniacs.in/",
  copyrightname: "insomniacs",
  copyrighttext: "All Rights Reserved",
  poweredby: "insomniacs",
  poweredbylink: "https://insomniacs.in/?utm_source=",
};

export async function getSettingsMap(): Promise<SiteSettingsMap> {
  try {
    await ensureSeeded();
    const rows = await Setting.find({ status: 1 }).lean<ISetting[]>();
    const map: SiteSettingsMap = {};
    for (const row of rows) {
      map[row.settings_key] = row.settings_value ?? "";
    }
    // Site URL is not stored in the DB at all; it always comes from the
    // environment. This keeps the deployed URL correct for every environment
    // (local/staging/live) without any manual DB update.
    map.url = process.env.NEXT_PUBLIC_SITE_URL || "/";
    return map;
  } catch (err) {
    console.error("Failed to load settings from MongoDB, using fallback:", err);
    return { ...FALLBACK_SETTINGS };
  }
}

export async function getAllActiveSettings(): Promise<ISetting[]> {
  await ensureSeeded();
  const rows = await Setting.find({ status: 1 })
    .sort({ settings_id: 1, settings_group: 1 })
    .lean<ISetting[]>();

  // Site URL is sourced from NEXT_PUBLIC_SITE_URL env var, not the DB, so it
  // is not shown/editable in the admin Settings UI at all.
  return rows.filter((row) => row.settings_key !== "url");
}
