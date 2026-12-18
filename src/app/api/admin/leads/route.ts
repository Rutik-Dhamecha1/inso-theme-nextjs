import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { ensureSeeded } from "@/lib/seed";
import { Lead } from "@/models";

const SEARCHABLE_FIELDS = [
  "fname",
  "lname",
  "email",
  "phone",
  "formtype",
  "message",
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
];

export async function GET(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await ensureSeeded();

  const { searchParams } = new URL(req.url);
  const search = (searchParams.get("search") || "").trim();
  const page = Math.max(1, Number(searchParams.get("page") || "1"));
  const limit = Math.min(
    100,
    Math.max(1, Number(searchParams.get("limit") || "15"))
  );
  const skip = (page - 1) * limit;

  const filter: Record<string, unknown> = {};
  if (search) {
    const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = SEARCHABLE_FIELDS.map((field) => ({ [field]: regex }));
  }

  const [totalRecords, records] = await Promise.all([
    Lead.countDocuments(filter),
    Lead.find(filter)
      .sort({ created_at: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
  ]);

  const totalPages = Math.max(1, Math.ceil(totalRecords / limit));

  return NextResponse.json({
    records,
    totalRecords,
    totalPages,
    page,
    search,
  });
}

