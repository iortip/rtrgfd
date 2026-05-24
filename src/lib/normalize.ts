import { ApiAdmin, Admin } from "./types";

export function normalizeAdmin(raw: ApiAdmin): Admin {
  return {
    id: raw._id,
    steamId: raw.steam?.steamid ?? "",
    steam64Id: raw.steam?.steam64_id ?? "",
    profileName: raw.steam?.profile_name ?? "",
    realName: raw.server?.real_name ?? "",
    rang: raw.server?.rang ?? "",
    server: raw.server?.server ?? "",
    online: raw.server?.online ?? false,
    probation: raw.server?.probation ?? false,
    joinDate: raw.server?.join_date ?? "",
    department: raw.server?.department ?? "",
    senior: raw.server?.senior ?? "",
    status: raw.server?.status ?? "",
    vacation: raw.server?.vacation ?? false,
    warning: raw.server?.warning ?? 0,
    tickets7d: raw.tickets?.["7d"] ?? 0,
    tickets30d: raw.tickets?.["30d"] ?? 0,
    lastDayMonth: raw.tickets?.last_day_month ?? "",
    lastUpdate: raw.tickets?.last_update ?? "",
    hours: raw.tickets?.hours ?? 0,
    required: raw.tickets?.required ?? 0,
    salary30d: raw.salary?.["30d"] ?? 0,
    salaryBonus: raw.salary?.bonus ?? 0,
    salaryText: raw.salary?.text ?? "",
    salaryBest: raw.salary?.best ?? false,
    forumLink: raw.links?.forum ?? "",
    discordLink: raw.links?.discord ?? "",
  };
}

export function isValidSeniorId(senior: string): boolean {
  if (!senior) return false;
  const trimmed = senior.trim();
  if (trimmed.length < 10) return false;
  if (!/^\d+$/.test(trimmed)) return false;
  return true;
}

export function normalizeSeniorId(senior: string): string {
  return senior.trim();
}
