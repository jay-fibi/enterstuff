import { NextRequest, NextResponse } from "next/server";
import { getAdminSettings, saveAdminSettings } from "@/src/lib/admin-settings";

// GET - retrieve settings (excluding password and security answers)
export async function GET(request: NextRequest) {
  const adminSession = request.cookies.get("admin_session");
  if (!adminSession || adminSession.value !== "authenticated") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const settings = getAdminSettings();
  return NextResponse.json({
    username: settings.username,
    passwordHint: settings.passwordHint,
    securityQuestions: settings.securityQuestions.map((q) => ({
      question: q.question,
      answer: "", // Don't expose answers
    })),
    logo: settings.logo,
    hasSecurityQuestions: settings.securityQuestions.length > 0,
  });
}

// PUT - update password
export async function PUT(request: NextRequest) {
  const adminSession = request.cookies.get("admin_session");
  if (!adminSession || adminSession.value !== "authenticated") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { action } = body;
    const settings = getAdminSettings();

    if (action === "change-password") {
      const { currentPassword, newPassword, passwordHint } = body;

      if (!currentPassword || !newPassword) {
        return NextResponse.json({ error: "Current and new password are required" }, { status: 400 });
      }

      if (currentPassword !== settings.password) {
        return NextResponse.json({ error: "Current password is incorrect" }, { status: 400 });
      }

      if (newPassword.length < 6) {
        return NextResponse.json({ error: "New password must be at least 6 characters" }, { status: 400 });
      }

      settings.password = newPassword;
      if (passwordHint) {
        settings.passwordHint = passwordHint;
      }
      saveAdminSettings(settings);
      return NextResponse.json({ success: true, message: "Password updated successfully" });
    }

    if (action === "update-security-questions") {
      const { securityQuestions } = body;

      if (!securityQuestions || !Array.isArray(securityQuestions) || securityQuestions.length < 2) {
        return NextResponse.json({ error: "At least 2 security questions are required" }, { status: 400 });
      }

      for (const q of securityQuestions) {
        if (!q.question || !q.answer) {
          return NextResponse.json({ error: "All questions and answers are required" }, { status: 400 });
        }
      }

      settings.securityQuestions = securityQuestions.map((q: { question: string; answer: string }) => ({
        question: q.question,
        answer: q.answer.toLowerCase().trim(),
      }));
      saveAdminSettings(settings);
      return NextResponse.json({ success: true, message: "Security questions updated successfully" });
    }

    if (action === "update-hint") {
      const { passwordHint } = body;
      if (!passwordHint) {
        return NextResponse.json({ error: "Password hint is required" }, { status: 400 });
      }
      settings.passwordHint = passwordHint;
      saveAdminSettings(settings);
      return NextResponse.json({ success: true, message: "Password hint updated successfully" });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
