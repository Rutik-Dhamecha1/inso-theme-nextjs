import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { ensureSeeded } from "@/lib/seed";
import { Lead } from "@/models";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await ensureSeeded();

  const [
    totalLeads,
    daywise,
    sources,
    mediums,
    devices,
    browsers,
    campaigns,
    landingPages,
  ] = await Promise.all([
    Lead.countDocuments(),
    Lead.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$created_at" } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]),
    Lead.aggregate([
      { $group: { _id: "$utm_source", views: { $sum: 1 } } },
      { $sort: { views: -1 } },
    ]),
    Lead.aggregate([
      { $group: { _id: "$utm_medium", views: { $sum: 1 } } },
      { $sort: { views: -1 } },
    ]),
    Lead.aggregate([
      { $group: { _id: "$browser_platform", views: { $sum: 1 } } },
      { $sort: { views: -1 } },
    ]),
    Lead.aggregate([
      { $group: { _id: "$browser_name", views: { $sum: 1 } } },
      { $sort: { views: -1 } },
    ]),
    Lead.aggregate([
      { $group: { _id: "$utm_campaign", views: { $sum: 1 } } },
      { $sort: { views: -1 } },
    ]),
    Lead.aggregate([
      { $group: { _id: "$utm_landing_page", views: { $sum: 1 } } },
      { $sort: { views: -1 } },
    ]),
  ]);

  const mapGroup = (arr: { _id: string | null; views: number }[]) =>
    arr.map((item) => ({
      label: item._id || "Direct / Unknown",
      views: item.views,
    }));

  return NextResponse.json({
    totalLeads,
    dataLabels: daywise.map((d) => d._id),
    dataPoints: daywise.map((d) => d.count),
    sources: mapGroup(sources),
    mediums: mapGroup(mediums),
    devices: mapGroup(devices),
    browsers: mapGroup(browsers),
    campaigns: mapGroup(campaigns),
    landingPages: mapGroup(landingPages),
  });
}

