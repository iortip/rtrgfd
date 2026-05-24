// ==================== API Types ====================

export interface ApiAdmin {
  _id: string;
  steam: {
    steamid: string;
    steam64_id: string;
    profile_name: string;
  };
  links: {
    forum: string;
    discord: string;
  };
  server: {
    real_name: string;
    rang: string;
    server: string;
    online: boolean;
    probation: boolean;
    join_date: string;
    department: string;
    senior: string;
    status: string;
    vacation: boolean;
    warning: number;
  };
  tickets: {
    "7d": number;
    "30d": number;
    last_day_month: string;
    last_update: string;
    hours: number;
    required: number;
  };
  salary: {
    "30d": number;
    bonus: number;
    text: string;
    best: boolean;
  };
}

// ==================== Processed Types ====================

export interface Admin {
  id: string;
  steamId: string;
  steam64Id: string;
  profileName: string;
  realName: string;
  rang: string;
  server: string;
  online: boolean;
  probation: boolean;
  joinDate: string;
  department: string;
  senior: string;
  status: string;
  vacation: boolean;
  warning: number;
  tickets7d: number;
  tickets30d: number;
  lastDayMonth: string;
  lastUpdate: string;
  hours: number;
  required: number;
  salary30d: number;
  salaryBonus: number;
  salaryText: string;
  salaryBest: boolean;
  forumLink: string;
  discordLink: string;
  avatarUrl?: string;
}

export interface SeniorGroup {
  senior: Admin;
  subordinates: Admin[];
}

export interface TeamStats {
  total: number;
  active: number;
  vacation: number;
  frost: number;
  sum7d: number;
  sum30d: number;
  avg7d: number;
  avg30d: number;
  totalWarnings: number;
  best7d: Admin | null;
  best30d: Admin | null;
  belowRequired: Admin[];
  latestUpdate: string;
}

export type SortKey = "name" | "7d" | "30d" | "warning" | "join_date";
export type SortDirection = "asc" | "desc";
export type ViewMode = "cards" | "table";
export type StatusFilter = "all" | "active" | "vacation" | "frost" | "warning";

export interface BackgroundOption {
  id: string;
  name: string;
  url: string;
}

export interface DashboardSettings {
  backgroundId: string;
  blurIntensity: number;
  transparency: number;
  animationsEnabled: boolean;
}

export interface RankConfig {
  icon: string;
  label: string;
  color: string;
}
