import { NextRequest, NextResponse } from "next/server";
import { getAdminSettings, saveAdminSettings } from "@/src/lib/admin-settings";

// GET - get security questions (without answers) and password hint for the reset form
export async function GET() {
  const settings = getAdminSettings();
  return NextResponse.json({
    passwordHint: settings.passwordHint,
    securityQuestions: settings.securityQuestions.map((q) => ({
      question: q.question,
    })),
  });
}

// POST - verify security answers and reset password
export async function POST(request: NextRequest) {
  try {
    const { answers, newPassword } = await request.json();
    const settings = getAdminSettings();

    if (!answers || !Array.isArray(answers) || !newPassword) {
      return NextResponse.json({ error: "Answers and new password are required" }, { status: 400 });
    }

    if (newPassword.length < 6) {
      return NextResponse.json({ error: "New password must be at least 6 characters" }, { status: 400 });
    }

    if (answers.length !== settings.securityQuestions.length) {
      return NextResponse.json({ error: "Please answer all security questions" }, { status: 400 });
    }

    // Verify answers
    const allCorrect = settings.securityQuestions.every(
      (q, i) => q.answer.toLowerCase().trim() === (answers[i] || "").toLowerCase().trim()
    );

    if (!allCorrect) {
      return NextResponse.json({ error: "One or more security answers are incorrect" }, { status: 400 });
    }

    // Reset password
    settings.password = newPassword;
    saveAdminSettings(settings);

    return NextResponse.json({ success: true, message: "Password has been reset successfully. You can now log in with your new password." });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
