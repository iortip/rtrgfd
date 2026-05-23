export function formatDate(dateStr: string): string {
  if (!dateStr) return "—";
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export function formatDateTime(dateStr: string): string {
  if (!dateStr) return "—";
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleString("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return dateStr;
  }
}

export function formatNumber(num: number): string {
  return num.toLocaleString("ru-RU");
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function getInitials(name: string): string {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export function getStatusLabel(status: string): string {
  const map: Record<string, string> = {
    "Активен": "Активен",
    "active": "Активен",
    "В отпуске": "В отпуске",
    "vacation": "В отпуске",
    "Мороз": "Мороз",
    "frost": "Мороз",
    "Заморожен": "Мороз",
  };
  return map[status] || status || "Неизвестно";
}

export function getStatusColor(status: string): string {
  const s = status.toLowerCase();
  if (s === "активен" || s === "active") return "text-emerald-400";
  if (s === "в отпуске" || s === "vacation") return "text-amber-400";
  if (s === "мороз" || s === "frost" || s === "заморожен") return "text-cyan-400";
  return "text-gray-400";
}

export function getStatusBgColor(status: string): string {
  const s = status.toLowerCase();
  if (s === "активен" || s === "active") return "bg-emerald-500/20 border-emerald-500/30";
  if (s === "в отпуске" || s === "vacation") return "bg-amber-500/20 border-amber-500/30";
  if (s === "мороз" || s === "frost" || s === "заморожен") return "bg-cyan-500/20 border-cyan-500/30";
  return "bg-gray-500/20 border-gray-500/30";
}
