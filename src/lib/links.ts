export function normalizeForumLink(link: string): string | null {
  const trimmed = (link || "").trim();
  if (!trimmed || trimmed === "-" || trimmed === "/" || trimmed === "." || trimmed === "0") {
    return null;
  }
  try {
    new URL(trimmed);
    return trimmed;
  } catch {
    if (trimmed.startsWith("http")) return trimmed;
    return null;
  }
}

export function normalizeDiscordLink(link: string): string | null {
  const trimmed = (link || "").trim();
  if (!trimmed || trimmed === "-" || trimmed === "/" || trimmed === "." || trimmed === "0") {
    return null;
  }
  // If it's a numeric ID
  if (/^\d{15,22}$/.test(trimmed)) {
    return `https://discord.com/users/${trimmed}`;
  }
  // If it's already a URL
  if (trimmed.startsWith("http")) {
    return trimmed;
  }
  return null;
}
