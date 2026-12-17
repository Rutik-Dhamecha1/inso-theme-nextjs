import { connectDB } from "./mongodb";
import { Banner, IBanner } from "@/models";

export interface PublicBannerSlide {
  id: string;
  name: string;
  xl: string;
  lg: string;
  md: string;
  sm: string;
  xs: string;
}

export const DEFAULT_BANNERS: PublicBannerSlide[] = [
  {
    id: "default-1",
    name: "Banner 1",
    xl: "/images/banner/banner-1-xl.webp",
    lg: "/images/banner/banner-1-lg.webp",
    md: "/images/banner/banner-1-md.webp",
    sm: "/images/banner/banner-1-sm.webp",
    xs: "/images/banner/banner-1-xs.webp",
  },
  {
    id: "default-2",
    name: "Banner 2",
    xl: "/images/banner/banner-2-xl.webp",
    lg: "/images/banner/banner-2-lg.webp",
    md: "/images/banner/banner-2-md.webp",
    sm: "/images/banner/banner-2-sm.webp",
    xs: "/images/banner/banner-2-xs.webp",
  },
];

export async function getActiveBanners(): Promise<PublicBannerSlide[]> {
  try {
    await connectDB();
    const rows = await Banner.find({ status: 1 })
      .sort({ sort_order: 1, banner_id: 1 })
      .lean<(IBanner & { _id: unknown })[]>();

    if (!rows || rows.length === 0) {
      return DEFAULT_BANNERS;
    }

    return rows.map((row) => ({
      id: String(row._id),
      name: row.name || "Banner",
      xl: row.xl_image,
      lg: row.lg_image || row.xl_image,
      md: row.md_image || row.xl_image,
      sm: row.sm_image || row.md_image || row.xl_image,
      xs: row.xs_image || row.sm_image || row.xl_image,
    }));
  } catch (err) {
    console.error("Failed to load banners from MongoDB, using defaults:", err);
    return DEFAULT_BANNERS;
  }
}

