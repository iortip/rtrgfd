import { Admin, SeniorGroup } from "./types";
import { isValidSeniorId, normalizeSeniorId } from "./normalize";

export function isSenior(admin: Admin): boolean {
  return admin.rang === "Старший Администратор";
}

export function groupBySenior(admins: Admin[]): {
  groups: SeniorGroup[];
  unassigned: Admin[];
} {
  const seniors = admins.filter(isSenior);
  const seniorMap = new Map<string, Admin>();

  for (const s of seniors) {
    if (s.steam64Id) {
      seniorMap.set(s.steam64Id, s);
    }
  }

  const groups: Map<string, Admin[]> = new Map();
  const unassigned: Admin[] = [];

  for (const admin of admins) {
    // Skip seniors themselves from subordinate lists
    if (isSenior(admin)) continue;

    const seniorId = normalizeSeniorId(admin.senior);

    if (!isValidSeniorId(seniorId)) {
      unassigned.push(admin);
      continue;
    }

    if (!seniorMap.has(seniorId)) {
      unassigned.push(admin);
      continue;
    }

    if (!groups.has(seniorId)) {
      groups.set(seniorId, []);
    }
    groups.get(seniorId)!.push(admin);
  }

  const result: SeniorGroup[] = seniors.map((senior) => ({
    senior,
    subordinates: groups.get(senior.steam64Id) || [],
  }));

  // Sort groups by subordinate count descending
  result.sort((a, b) => b.subordinates.length - a.subordinates.length);

  return { groups: result, unassigned };
}
