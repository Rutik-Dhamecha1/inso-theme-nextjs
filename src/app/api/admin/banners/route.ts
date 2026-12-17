import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { Banner } from "@/models";
import { saveBannerFile } from "@/lib/upload";

export async function GET() {
  const session = await getAdminSession();
  if (!session || session.userrole !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();
  const banners = await Banner.find()
    .sort({ sort_order: 1, banner_id: 1 })
    .lean();

  return NextResponse.json({ banners });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session || session.userrole !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const formData = await req.formData();

    const name = String(formData.get("name") || "").trim();
    const sortOrder = Number(formData.get("sort_order") || 1);

    const xlFile = formData.get("xl_image") as File | null;
    const lgFile = formData.get("lg_image") as File | null;
    const mdFile = formData.get("md_image") as File | null;
    const smFile = formData.get("sm_image") as File | null;
    const xsFile = formData.get("xs_image") as File | null;

    if (!name) {
      return NextResponse.json(
        { error: "Banner Name is required" },
        { status: 400 }
      );
    }
    if (!xlFile || xlFile.size === 0) {
      return NextResponse.json(
        { error: "Desktop Image (XL) is required" },
        { status: 400 }
      );
    }

    const [xlUrl, lgUrl, mdUrl, smUrl, xsUrl] = await Promise.all([
      saveBannerFile(xlFile, "xl"),
      saveBannerFile(lgFile, "lg"),
      saveBannerFile(mdFile, "md"),
      saveBannerFile(smFile, "sm"),
      saveBannerFile(xsFile, "xs"),
    ]);

    const lastBanner = await Banner.findOne()
      .sort({ banner_id: -1 })
      .lean();
    const nextId = lastBanner ? (lastBanner.banner_id || 0) + 1 : 1;

    const banner = await Banner.create({
      banner_id: nextId,
      name,
      xl_image: xlUrl,
      lg_image: lgUrl || xlUrl,
      md_image: mdUrl || xlUrl,
      sm_image: smUrl || mdUrl || xlUrl,
      xs_image: xsUrl || smUrl || xlUrl,
      sort_order: Number.isFinite(sortOrder) ? sortOrder : nextId,
      status: 1,
      created_at: new Date(),
    });

    return NextResponse.json({ success: true, banner });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : String(err) },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session || session.userrole !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const { order } = (await req.json()) as {
      order: { id: string; sort_order: number }[];
    };

    if (!Array.isArray(order)) {
      return NextResponse.json({ error: "Invalid order payload" }, { status: 400 });
    }

    await Promise.all(
      order.map((item) =>
        Banner.updateOne(
          { _id: item.id },
          { $set: { sort_order: item.sort_order } }
        )
      )
    );

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : String(err) },
      { status: 500 }
    );
  }
}

