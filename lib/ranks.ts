import { RankConfig } from "./types";

export const RANK_CONFIG: Record<string, RankConfig> = {
  curator: {
    icon: "https://i.imgur.com/iBqJyzD.png",
    label: "Куратор",
    color: "rgb(111, 82, 112)",
  },
  sudo_curator: {
    icon: "https://i.imgur.com/iBqJyzD.png",
    label: "Судо-Куратор",
    color: "#a7a7a7",
  },
  assistant: {
    icon: "https://i.imgur.com/k97E04n.png",
    label: "Ассистент",
    color: "#fffb00",
  },
  senior_admin: {
    icon: "https://i.imgur.com/t8SEUoK.png",
    label: "Старший Администратор",
    color: "#d400ff",
  },
  admin: {
    icon: "https://i.imgur.com/nUYtbop.png",
    label: "Администратор",
    color: "#ff0505",
  },
  operator: {
    icon: "https://i.imgur.com/mcjtY12.png",
    label: "Оператор",
    color: "#35c589",
  },
  moderator: {
    icon: "https://i.imgur.com/g2wPdv0.png",
    label: "Модератор",
    color: "rgb(13, 47, 238)",
  },
  d_admin: {
    icon: "https://i.imgur.com/rR9i2Dp.png",
    label: "Дискорд Администратор",
    color: "rgb(77, 221, 197)",
  },
  d_moderator: {
    icon: "https://i.imgur.com/1Fi3GhA.png",
    label: "Дискорд Модератор",
    color: "rgb(201, 128, 34)",
  },
  intern: {
    icon: "https://i.imgur.com/ffrvDQp.png",
    label: "Стажер",
    color: "rgb(146, 146, 146)",
  },
};

const RANK_MAP: Record<string, string> = {
  "Куратор": "curator",
  "Судо-Куратор": "sudo_curator",
  "Судо Куратор": "sudo_curator",
  "Ассистент": "assistant",
  "Старший Администратор": "senior_admin",
  "Администратор": "admin",
  "Оператор": "operator",
  "Модератор": "moderator",
  "Дискорд Администратор": "d_admin",
  "Дискорд Модератор": "d_moderator",
  "Стажер": "intern",
  "Стажёр": "intern",
};

export function getRankKey(rang: string): string {
  return RANK_MAP[rang] || "intern";
}

export function getRankConfig(rang: string): RankConfig {
  const key = getRankKey(rang);
  return RANK_CONFIG[key] || RANK_CONFIG.intern;
}
