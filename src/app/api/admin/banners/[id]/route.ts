import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { Banner } from "@/models";
import { deleteBannerFile, saveBannerFile } from "@/lib/upload";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session || session.userrole !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const { id } = await context.params;
    const existing = await Banner.findById(id);
    if (!existing) {
      return NextResponse.json({ error: "Banner not found" }, { status: 404 });
    }

    const contentType = req.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      const body = await req.json();
      if (typeof body.status === "number") {
        existing.status = body.status;
      }
      if (typeof body.sort_order === "number") {
        existing.sort_order = body.sort_order;
      }
      await existing.save();
      return NextResponse.json({ success: true, banner: existing });
    }

    const formData = await req.formData();
    const name = String(formData.get("name") || "").trim();
    const sortOrderRaw = formData.get("sort_order");

    if (name) existing.name = name;
    if (sortOrderRaw !== null && sortOrderRaw !== "") {
      const parsed = Number(sortOrderRaw);
      if (Number.isFinite(parsed)) existing.sort_order = parsed;
    }

    const xlFile = formData.get("xl_image") as File | null;
    const lgFile = formData.get("lg_image") as File | null;
    const mdFile = formData.get("md_image") as File | null;
    const smFile = formData.get("sm_image") as File | null;
    const xsFile = formData.get("xs_image") as File | null;

    if (xlFile && xlFile.size > 0) {
      const oldXl = existing.xl_image;
      const newXl = await saveBannerFile(xlFile, "xl");
      existing.xl_image = newXl;
      if (!existing.lg_image || existing.lg_image === oldXl) {
        existing.lg_image = newXl;
      }
      deleteBannerFile(oldXl);
    }
    if (lgFile && lgFile.size > 0) {
      const oldLg = existing.lg_image;
      existing.lg_image = await saveBannerFile(lgFile, "lg");
      if (oldLg !== existing.xl_image) deleteBannerFile(oldLg);
    }
    if (mdFile && mdFile.size > 0) {
      const oldMd = existing.md_image;
      existing.md_image = await saveBannerFile(mdFile, "md");
      if (oldMd !== existing.xl_image) deleteBannerFile(oldMd);
    }
    if (smFile && smFile.size > 0) {
      const oldSm = existing.sm_image;
      existing.sm_image = await saveBannerFile(smFile, "sm");
      if (oldSm !== existing.xl_image) deleteBannerFile(oldSm);
    }
    if (xsFile && xsFile.size > 0) {
      const oldXs = existing.xs_image;
      existing.xs_image = await saveBannerFile(xsFile, "xs");
      if (oldXs !== existing.xl_image) deleteBannerFile(oldXs);
    }

    await existing.save();
    return NextResponse.json({ success: true, banner: existing });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : String(err) },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session || session.userrole !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const { id } = await context.params;
    const existing = await Banner.findByIdAndDelete(id).lean();
    if (!existing) {
      return NextResponse.json({ error: "Banner not found" }, { status: 404 });
    }

    const uniqueFiles = new Set(
      [
        existing.xl_image,
        existing.lg_image,
        existing.md_image,
        existing.sm_image,
        existing.xs_image,
      ].filter(Boolean) as string[]
    );
    uniqueFiles.forEach((f) => deleteBannerFile(f));

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : String(err) },
      { status: 500 }
    );
  }
}

