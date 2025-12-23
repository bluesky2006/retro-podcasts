import type { Podcast } from "@/lib/types";
import PodcastCard from "./PodcastCard";

type Props = {
  podcasts: Podcast[];
  onSelect: (podcast: Podcast) => void;
};

export default function PodcastGrid({ podcasts, onSelect }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {podcasts.map((podcast) => (
        <PodcastCard key={podcast.id} podcast={podcast} onSelect={onSelect} />
      ))}
    </div>
  );
}
