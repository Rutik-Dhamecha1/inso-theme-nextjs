import fs from "fs";
import path from "path";

const UPLOAD_DIR = path.join(process.cwd(), "public", "images", "banner", "uploads");

export async function saveBannerFile(
  file: File | null,
  variant: string
): Promise<string> {
  if (!file || file.size === 0) return "";
  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  }
  const ext = path.extname(file.name) || ".webp";
  const safeExt = ext.replace(/[^a-zA-Z0-9.]/g, "") || ".webp";
  const filename = `banner-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 7)}-${variant}${safeExt}`;
  const fullPath = path.join(UPLOAD_DIR, filename);
  const buffer = Buffer.from(await file.arrayBuffer());
  fs.writeFileSync(fullPath, buffer);
  return `/images/banner/uploads/${filename}`;
}

export function deleteBannerFile(publicUrl: string | undefined): void {
  if (!publicUrl || !publicUrl.startsWith("/images/banner/uploads/")) return;
  try {
    const filename = path.basename(publicUrl);
    const fullPath = path.join(UPLOAD_DIR, filename);
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }
  } catch (err) {
    console.error("Failed to delete old banner file:", err);
  }
}

