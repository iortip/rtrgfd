import { BackgroundOption } from "./types";

export const BG_OPTIONS: BackgroundOption[] = [
  { id: "bg1", name: "Фон 01", url: "https://i.imgur.com/MpiTIPp.jpeg" },
  { id: "bg2", name: "Фон 02", url: "https://i.imgur.com/5251qqI.jpeg" },
  { id: "bg3", name: "Фон 03", url: "https://i.imgur.com/aO0bW5Y.jpeg" },
  { id: "bg4", name: "Фон 04", url: "https://i.imgur.com/HN4JFFC.png" },
  { id: "bg5", name: "Фон 05", url: "https://i.imgur.com/xp9Z6zO.jpeg" },
  { id: "bg6", name: "Фон 06", url: "https://i.imgur.com/5xGFarZ.png" },
  { id: "bg7", name: "Фон 07", url: "https://i.imgur.com/yQNtpSg.png" },
  { id: "bg8", name: "Фон 08", url: "https://i.imgur.com/CRxWtSo.png" },
  { id: "bg9", name: "Фон 09", url: "https://i.imgur.com/zHl4soe.jpeg" },
  { id: "bg10", name: "Фон 10", url: "https://i.imgur.com/dPp05Jv.png" },
  { id: "bg11", name: "Фон 11", url: "https://i.imgur.com/l0g01tN.png" },
  { id: "bg12", name: "Фон 12", url: "https://i.imgur.com/iR8AZ8j.png" },
];

export function getBackgroundUrl(id: string): string {
  const bg = BG_OPTIONS.find((b) => b.id === id);
  return bg ? bg.url : BG_OPTIONS[0].url;
}
