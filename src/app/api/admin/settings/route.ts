import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getAllActiveSettings } from "@/lib/settings";
import { ensureSeeded } from "@/lib/seed";
import { Setting } from "@/models";
import { generateLogs } from "@/lib/logger";

export async function GET() {
  const session = await getAdminSession();
  if (!session || session.userrole !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const settings = await getAllActiveSettings();
  return NextResponse.json({ settings });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session || session.userrole !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await ensureSeeded();
  const body = (await req.json()) as Record<string, string>;

  // "url" (Site URL) is sourced from NEXT_PUBLIC_SITE_URL env var, not the DB.
  // Ignore any attempt to write it so the env value always stays authoritative.
  const { url: _ignoredUrl, ...persistable } = body;

  const updates = Object.entries(persistable).map(([key, value]) =>
    Setting.updateOne(
      { settings_key: key },
      { $set: { settings_value: String(value ?? "") } }
    )
  );

  await Promise.all(updates);
  generateLogs("settings", body);

  return NextResponse.json({ statusCode: 200, data: body });
}

