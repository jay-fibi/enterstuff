import { NextRequest, NextResponse } from "next/server";
import { getAdminSettings } from "@/src/lib/admin-settings";

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();
    const settings = getAdminSettings();

    if (username === settings.username && password === settings.password) {
      const response = NextResponse.json({ success: true });
      response.cookies.set("admin_session", "authenticated", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24, // 24 hours
      });
      return response;
    }

    return NextResponse.json({ error: "Invalid username or password" }, { status: 401 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
