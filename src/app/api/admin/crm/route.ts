import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { ensureSeeded } from "@/lib/seed";
import { CrmConfig } from "@/models";

export async function GET() {
  const session = await getAdminSession();
  if (!session || session.userrole !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await ensureSeeded();
  const config = await CrmConfig.findOne({ key: "default" }).lean();
  return NextResponse.json({ config });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session || session.userrole !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await ensureSeeded();
  const body = await req.json();

  let parsedRaw: Record<string, unknown> = {};
  if (typeof body.raw_config === "string" && body.raw_config.trim()) {
    try {
      parsedRaw = JSON.parse(body.raw_config);
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON in CRM configuration" },
        { status: 400 }
      );
    }
  }

  const updateFields = {
    enabled:
      typeof body.enabled === "boolean"
        ? body.enabled
        : typeof parsedRaw.enabled === "boolean"
        ? parsedRaw.enabled
        : true,
    endpoint_url: String(
      body.endpoint_url ?? parsedRaw.endpoint_url ?? ""
    ).trim(),
    access_token: String(
      body.access_token ?? parsedRaw.access_token ?? ""
    ).trim(),
    access_apikey: String(
      body.access_apikey ?? parsedRaw.access_apikey ?? ""
    ).trim(),
    policycode: String(body.policycode ?? parsedRaw.policycode ?? "").trim(),
    project: String(body.project ?? parsedRaw.project ?? "").trim(),
    lead_source: String(
      body.lead_source ?? parsedRaw.lead_source ?? ""
    ).trim(),
    lead_secondary_source: String(
      body.lead_secondary_source ?? parsedRaw.lead_secondary_source ?? ""
    ).trim(),
    lead_tertiary_source: String(
      body.lead_tertiary_source ?? parsedRaw.lead_tertiary_source ?? ""
    ).trim(),
    raw_config:
      typeof body.raw_config === "string" && body.raw_config.trim()
        ? body.raw_config
        : JSON.stringify(
            {
              enabled: body.enabled ?? true,
              endpoint_url: body.endpoint_url ?? "",
              access_token: body.access_token ?? "",
              access_apikey: body.access_apikey ?? "",
              policycode: body.policycode ?? "",
              project: body.project ?? "",
              lead_source: body.lead_source ?? "",
              lead_secondary_source: body.lead_secondary_source ?? "",
              lead_tertiary_source: body.lead_tertiary_source ?? "",
            },
            null,
            2
          ),
    updated_at: new Date(),
  };

  const config = await CrmConfig.findOneAndUpdate(
    { key: "default" },
    { $set: updateFields },
    { upsert: true, new: true }
  ).lean();

  return NextResponse.json({ success: true, config });
}

