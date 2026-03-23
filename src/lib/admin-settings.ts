import fs from "fs";
import path from "path";

export interface SecurityQuestion {
  question: string;
  answer: string;
}

export interface AdminSettings {
  username: string;
  password: string;
  passwordHint: string;
  securityQuestions: SecurityQuestion[];
  logo: string | null;
}

const SETTINGS_PATH = path.join(process.cwd(), "src/data/admin-settings.json");

export function getAdminSettings(): AdminSettings {
  const data = fs.readFileSync(SETTINGS_PATH, "utf-8");
  return JSON.parse(data);
}

export function saveAdminSettings(settings: AdminSettings): void {
  fs.writeFileSync(SETTINGS_PATH, JSON.stringify(settings, null, 2), "utf-8");
}
