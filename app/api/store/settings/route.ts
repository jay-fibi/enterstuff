import { NextResponse } from "next/server";
import { getAdminSettings } from "@/src/lib/admin-settings";

// Public endpoint - returns store logo for the storefront
export async function GET() {
  try {
    const settings = getAdminSettings();
    return NextResponse.json({
      logo: settings.logo,
    });
  } catch {
    return NextResponse.json({ logo: null });
  }
}
