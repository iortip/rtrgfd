import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    const res = await fetch(
      "https://admin.unionteams.ru/api/v2/admins/list/4",
      {
        signal: controller.signal,
        headers: {
          "User-Agent": "UnionTeams-Dashboard/1.0",
          Accept: "application/json",
        },
      }
    );

    clearTimeout(timeout);

    if (!res.ok) {
      return NextResponse.json(
        { error: `Upstream API returned ${res.status}` },
        { status: 502 }
      );
    }

    const data = await res.json();
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown error";
    console.error("Failed to fetch admins:", message);
    return NextResponse.json(
      { error: `Failed to fetch admin data: ${message}` },
      { status: 502 }
    );
  }
}
