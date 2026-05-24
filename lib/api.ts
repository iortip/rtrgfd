import { ApiAdmin, Admin } from "./types";
import { normalizeAdmin } from "./normalize";

export async function fetchAdmins(): Promise<Admin[]> {
  const res = await fetch("/api/admins", { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Failed to fetch admins: ${res.status} ${res.statusText}`);
  }
  const data: ApiAdmin[] = await res.json();
  if (!Array.isArray(data)) {
    throw new Error("Invalid API response: expected an array");
  }
  return data.map(normalizeAdmin);
}

export function getSteamAvatarUrl(steam64Id: string): string {
  if (!steam64Id) return "https://i.imgur.com/7jx4MKF.png";
  return `/api/steam-avatar/${steam64Id}`;
}
