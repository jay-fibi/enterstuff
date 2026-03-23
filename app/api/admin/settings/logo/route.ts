import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { getAdminSettings, saveAdminSettings } from "@/src/lib/admin-settings";

export async function POST(request: NextRequest) {
  const adminSession = request.cookies.get("admin_session");
  if (!adminSession || adminSession.value !== "authenticated") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("logo") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    // Validate file type
    const allowedTypes = ["image/png", "image/jpeg", "image/jpg", "image/svg+xml", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: "Invalid file type. Allowed: PNG, JPG, SVG, WebP" }, { status: 400 });
    }

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      return NextResponse.json({ error: "File size must be under 2MB" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Ensure uploads directory exists
    const uploadsDir = path.join(process.cwd(), "public/uploads");
    await mkdir(uploadsDir, { recursive: true });

    // Save with a consistent name so it's easy to reference
    const ext = file.name.split(".").pop() || "png";
    const filename = `store-logo.${ext}`;
    const filepath = path.join(uploadsDir, filename);

    await writeFile(filepath, buffer);

    // Update settings
    const settings = getAdminSettings();
    settings.logo = `/uploads/${filename}`;
    saveAdminSettings(settings);

    return NextResponse.json({ success: true, logo: `/uploads/${filename}` });
  } catch {
    return NextResponse.json({ error: "Failed to upload logo" }, { status: 500 });
  }
}

// DELETE - remove logo
export async function DELETE(request: NextRequest) {
  const adminSession = request.cookies.get("admin_session");
  if (!adminSession || adminSession.value !== "authenticated") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const settings = getAdminSettings();
    settings.logo = null;
    saveAdminSettings(settings);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to remove logo" }, { status: 500 });
  }
}
