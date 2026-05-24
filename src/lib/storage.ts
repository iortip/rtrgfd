import { DashboardSettings } from "./types";

const STORAGE_KEYS = {
  background: "ut_bg",
  selectedSenior: "ut_senior",
  settings: "ut_settings",
} as const;

const DEFAULT_SETTINGS: DashboardSettings = {
  backgroundId: "bg1",
  blurIntensity: 16,
  transparency: 0.6,
  animationsEnabled: true,
};

export function loadSettings(): DashboardSettings {
  if (typeof window === "undefined") return DEFAULT_SETTINGS;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.settings);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: DashboardSettings): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  } catch {
    // ignore
  }
}

export function loadSelectedSenior(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(STORAGE_KEYS.selectedSenior);
  } catch {
    return null;
  }
}

export function saveSelectedSenior(id: string): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEYS.selectedSenior, id);
  } catch {
    // ignore
  }
}
