import { NextResponse } from "next/server";
import { XMLParser } from "fast-xml-parser";

const ALLOWED_HOSTS = new Set([
  "audioboom.com",
  "pixelgaiden.podbean.com",
  "caneandrinse.com",
  "www.caneandrinse.com",
  "maximumpowerup.com",
  "www.maximumpowerup.com",
]);

export const revalidate = 60 * 30; // 30 mins

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const url = searchParams.get("url");

  if (!url) {
    return NextResponse.json({ error: "Missing url" }, { status: 400 });
  }

  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return NextResponse.json({ error: "Invalid url" }, { status: 400 });
  }

  if (!ALLOWED_HOSTS.has(parsed.hostname)) {
    return NextResponse.json({ error: "Host not allowed" }, { status: 403 });
  }

  const res = await fetch(parsed.toString(), {
    next: { revalidate },
    redirect: "follow",
    headers: {
      "User-Agent": "Mozilla/5.0 (compatible; RetroPodcasts/1.0)",
      Accept: "application/rss+xml, application/xml;q=0.9, */*;q=0.8",
    },
  });

  if (!res.ok) {
    return NextResponse.json({ error: `Upstream error: ${res.status}` }, { status: res.status });
  }

  const xmlText = await res.text();

  const parser = new XMLParser({
    ignoreAttributes: false,
  });

  const data = parser.parse(xmlText);
  return NextResponse.json(data);
}
