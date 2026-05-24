import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const FALLBACK_AVATAR = "https://i.imgur.com/7jx4MKF.png";

async function fetchSteamAvatar(steam64id: string): Promise<string> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    const res = await fetch(
      `https://steamcommunity.com/profiles/${steam64id}/?xml=1`,
      {
        signal: controller.signal,
        headers: {
          "User-Agent": "UnionTeams-Dashboard/1.0",
        },
      }
    );

    clearTimeout(timeout);

    if (!res.ok) return FALLBACK_AVATAR;

    const xml = await res.text();

    // Extract avatarFull from XML
    const match = xml.match(/<avatarFull><!\[CDATA\[(.*?)\]\]><\/avatarFull>/);
    if (match && match[1]) {
      return match[1];
    }

    // Try without CDATA
    const match2 = xml.match(/<avatarFull>(.*?)<\/avatarFull>/);
    if (match2 && match2[1]) {
      return match2[1];
    }

    return FALLBACK_AVATAR;
  } catch {
    return FALLBACK_AVATAR;
  }
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ steam64id: string }> }
) {
  const { steam64id } = await params;

  if (!steam64id || !/^\d{10,}$/.test(steam64id)) {
    return NextResponse.redirect(FALLBACK_AVATAR);
  }

  const avatarUrl = await fetchSteamAvatar(steam64id);

  return NextResponse.json(
    { url: avatarUrl },
    {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    }
  );
}
