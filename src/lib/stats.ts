import { Admin, TeamStats } from "./types";

export function calculateTeamStats(subordinates: Admin[]): TeamStats {
  const total = subordinates.length;
  const active = subordinates.filter(
    (a) => a.status === "Активен" || a.status === "active"
  ).length;
  const vacation = subordinates.filter(
    (a) => a.vacation || a.status === "В отпуске" || a.status === "vacation"
  ).length;
  const frost = subordinates.filter(
    (a) => a.status === "Мороз" || a.status === "frost" || a.status === "Заморожен"
  ).length;

  const sum7d = subordinates.reduce((sum, a) => sum + a.tickets7d, 0);
  const sum30d = subordinates.reduce((sum, a) => sum + a.tickets30d, 0);
  const avg7d = total > 0 ? Math.round((sum7d / total) * 10) / 10 : 0;
  const avg30d = total > 0 ? Math.round((sum30d / total) * 10) / 10 : 0;
  const totalWarnings = subordinates.reduce((sum, a) => sum + a.warning, 0);

  let best7d: Admin | null = null;
  let best30d: Admin | null = null;

  for (const a of subordinates) {
    if (!best7d || a.tickets7d > best7d.tickets7d) best7d = a;
    if (!best30d || a.tickets30d > best30d.tickets30d) best30d = a;
  }

  const belowRequired = subordinates.filter(
    (a) => a.required > 0 && a.tickets7d < a.required && a.status !== "В отпуске" && a.status !== "Мороз" && !a.vacation
  );

  let latestUpdate = "";
  for (const a of subordinates) {
    if (a.lastUpdate && a.lastUpdate > latestUpdate) {
      latestUpdate = a.lastUpdate;
    }
  }

  return {
    total,
    active,
    vacation,
    frost,
    sum7d,
    sum30d,
    avg7d,
    avg30d,
    totalWarnings,
    best7d,
    best30d,
    belowRequired,
    latestUpdate,
  };
}
