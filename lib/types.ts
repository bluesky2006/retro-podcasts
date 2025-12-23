export type Episode = {
  num: number;
  title: string;
  duration: string;
};

export type Podcast = {
  id: number;
  name: string;
  description: string;
  archiveStartYear: number;
  episodeCount: number;
  color: string;
  imageUrl?: string;
  episodes: Episode[];
};

export type SortBy = "name" | "year" | "rating";
