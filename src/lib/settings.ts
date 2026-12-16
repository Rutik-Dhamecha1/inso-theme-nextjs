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
    return map;
  } catch (err) {
    console.error("Failed to load settings from MongoDB, using fallback:", err);
    return { ...FALLBACK_SETTINGS };
  }
}

export async function getAllActiveSettings(): Promise<ISetting[]> {
  await ensureSeeded();
  return Setting.find({ status: 1 })
    .sort({ settings_id: 1, settings_group: 1 })
    .lean<ISetting[]>();
}
