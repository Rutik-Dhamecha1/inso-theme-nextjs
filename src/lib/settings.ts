import { ensureSeeded } from "./seed";
import { Setting, ISetting } from "@/models";

export type SiteSettingsMap = Record<string, string>;

export async function getSettingsMap(): Promise<SiteSettingsMap> {
  await ensureSeeded();
  const rows = await Setting.find({ status: 1 }).lean<ISetting[]>();
  const map: SiteSettingsMap = {};
  for (const row of rows) {
    map[row.settings_key] = row.settings_value ?? "";
  }
  return map;
}

export async function getAllActiveSettings(): Promise<ISetting[]> {
  await ensureSeeded();
  return Setting.find({ status: 1 })
    .sort({ settings_id: 1, settings_group: 1 })
    .lean<ISetting[]>();
}

