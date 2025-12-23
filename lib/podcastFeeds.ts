export type Feed = {
  id: number;
  name: string;
  rssUrl: string;
  fallback: {
    description: string;
    archiveStartYear: number;
  };
};

export const PODCAST_FEEDS: readonly Feed[] = [
  {
    id: 1,
    name: "Retronauts",
    rssUrl: "https://audioboom.com/channels/5081747.rss",
    fallback: {
      description:
        "The original classic gaming podcast exploring video game history one game at a time.",
      archiveStartYear: 2006,
    },
  },
  {
    id: 2,
    name: "The Retro Hour",
    rssUrl: "https://audioboom.com/channels/4970769.rss",
    fallback: {
      description:
        "Weekly retro gaming and technology news with interviews from industry veterans.",
      archiveStartYear: 2016,
    },
  },
  {
    id: 3,
    name: "Pixel Gaiden",
    rssUrl: "https://pixelgaiden.podbean.com/feed.xml",
    fallback: {
      description:
        "Retro gaming discussion, interviews and collecting talk with a relaxed, community feel.",
      archiveStartYear: 2017,
    },
  },
  {
    id: 4,
    name: "Cane and Rinse",
    rssUrl: "https://caneandrinse.com/feed/podcast/",
    fallback: {
      description:
        "Thoughtful, long-form discussions on video games past and present, often with historical depth.",
      archiveStartYear: 2011,
    },
  },
] as const;
