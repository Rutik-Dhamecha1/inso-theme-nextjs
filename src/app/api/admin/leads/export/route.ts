import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { ensureSeeded } from "@/lib/seed";
import { Lead } from "@/models";

const CSV_COLUMNS = [
  "_id",
  "fname",
  "lname",
  "email",
  "phone",
  "formtype",
  "message",
  "random_val",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "utm_isource",
  "utm_imedium",
  "utm_icampaign",
  "utm_icontent",
  "utm_iterm",
  "utm_initial_referrer",
  "utm_last_referrer",
  "utm_landing_page",
  "utm_visits",
  "browser_name",
  "browser_version",
  "browser_platform",
  "ip_address",
  "created_at",
] as const;

function escapeCsvCell(val: unknown): string {
  if (val === null || val === undefined) return "";
  const str = val instanceof Date ? val.toISOString() : String(val);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await ensureSeeded();
  const leads = await Lead.find().sort({ created_at: -1 }).lean();

  const headerRow = CSV_COLUMNS.map((col) => (col === "_id" ? "id" : col)).join(
    ","
  );
  const dataRows = leads.map((lead, idx) =>
    CSV_COLUMNS.map((col) =>
      col === "_id"
        ? String(idx + 1)
        : escapeCsvCell((lead as Record<string, unknown>)[col])
    ).join(",")
  );
  const csv = [headerRow, ...dataRows].join("\r\n");

  const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let randomString = "";
  for (let i = 0; i < 10; i++) {
    randomString += chars[Math.floor(Math.random() * chars.length)];
  }
  const now = new Date();
  const dateStr = `${String(now.getDate()).padStart(2, "0")}-${String(
    now.getMonth() + 1
  ).padStart(2, "0")}-${now.getFullYear()}`;

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename=Insomniacs-${randomString}-${dateStr}.csv`,
    },
  });
}

