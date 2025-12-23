import type { Episode, Podcast } from "./types";
import type { Feed } from "./podcastFeeds";

function yearFromPubDate(value: unknown): number | undefined {
  const text = textFromRssField(value);
  if (!text) return undefined;
  const date = new Date(text);
  return Number.isNaN(date.getTime()) ? undefined : date.getFullYear();
}

function attrFromRssField(value: unknown, attrName: string): string | undefined {
  if (!value || typeof value !== "object") return undefined;
  const rec = value as Record<string, unknown>;
  const v = rec[`@_${attrName}`];
  return typeof v === "string" ? v : undefined;
}

function firstDefined(...values: Array<string | undefined>): string | undefined {
  return values.find(Boolean);
}

function imageUrlFromChannel(channelRec?: Record<string, unknown>): string | undefined {
  if (!channelRec) return undefined;

  // itunes:image href="..."
  const itunesImage = channelRec["itunes:image"];
  const itunesHref = attrFromRssField(itunesImage, "href");

  // <image><url>...</url></image>
  const imageNode = channelRec["image"];
  const imageUrl =
    imageNode && typeof imageNode === "object"
      ? textFromRssField((imageNode as Record<string, unknown>)["url"])
      : undefined;

  // Sometimes <itunes:image> is just a string (rare)
  const itunesText = textFromRssField(itunesImage);

  return firstDefined(itunesHref, imageUrl, itunesText);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object";
}

export function textFromRssField(value: unknown): string | undefined {
  if (typeof value === "string") return value;
  if (isRecord(value)) {
    const t = value["#text"];
    if (typeof t === "string") return t;
  }
  return undefined;
}

export function normaliseDuration(raw: unknown): string {
  const str = textFromRssField(raw) ?? (raw == null ? "" : String(raw));
  const duration = str.trim();

  // seconds -> M:SS
  if (duration && !duration.includes(":") && /^\d+$/.test(duration)) {
    const totalSeconds = parseInt(duration, 10);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  }

  return duration || "N/A";
}

export function parsePodcastFromRssJson(feed: Feed, data: unknown): Podcast {
  const rss = isRecord(data) ? (data["rss"] as unknown) : undefined;
  const channel = isRecord(rss) ? (rss["channel"] as unknown) : undefined;

  const channelRec = isRecord(channel) ? channel : undefined;

  const description = textFromRssField(channelRec?.["description"]) ?? feed.fallback.description;

  const imageUrl = imageUrlFromChannel(channelRec);

  const channelItem = channelRec?.["item"];
  const rawItems: unknown[] = Array.isArray(channelItem)
    ? channelItem
    : channelItem
    ? [channelItem]
    : [];

  const years = rawItems
    .map((item) => {
      const it = isRecord(item) ? item : {};
      return yearFromPubDate(it["pubDate"]);
    })
    .filter((y): y is number => typeof y === "number");

  const archiveStartYear = years.length > 0 ? Math.min(...years) : feed.fallback.year;

  const episodeCount = rawItems.length;

  const episodes: Episode[] = rawItems.slice(0, 10).map((item, index) => {
    const it = isRecord(item) ? item : {};

    const title = (textFromRssField(it["title"]) ?? `Episode ${index + 1}`).substring(0, 100);

    const duration = normaliseDuration(it["itunes:duration"] ?? it["duration"]);

    return {
      num: rawItems.length - index,
      title,
      duration,
    };
  });

  return {
    id: feed.id,
    name: feed.name,
    description,
    archiveStartYear,
    episodeCount,
    color: feed.color,
    imageUrl,
    episodes: episodes.length
      ? episodes
      : [{ num: 1, title: "No episodes found", duration: "N/A" }],
  };
}
