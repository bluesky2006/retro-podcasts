import type { Podcast } from "@/lib/types";
import Image from "next/image";

type Props = {
  podcast: Podcast;
  onSelect: (podcast: Podcast) => void;
};

export default function PodcastCard({ podcast, onSelect }: Props) {
  return (
    <div
      onClick={() => onSelect(podcast)}
      className="aspect-square cursor-pointer group relative overflow-hidden rounded-xl border border-amber-400/15 bg-zinc-900/30 hover:bg-zinc-900/45 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-amber-500/5"
    >
      <div className="absolute inset-0 bg-linear-to-b from-amber-50/5 via-transparent to-transparent opacity-70" />
      <div className="absolute inset-0 ring-1 ring-inset ring-amber-300/10 group-hover:ring-amber-300/20 transition" />
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all" />

      <div className="relative h-full flex flex-col items-center justify-center p-6 text-white">
        {podcast.imageUrl ? (
          <div className="relative w-24 h-24 mb-4">
            <Image
              src={podcast.imageUrl}
              alt={`${podcast.name} artwork`}
              fill
              className="w-24 h-24 rounded-md object-cover mb-4 border border-amber-200/20 shadow-lg shadow-black/40"
              sizes="96px"
            />
          </div>
        ) : (
          <div className="text-6xl mb-4 filter drop-shadow-lg">🎮</div>
        )}
        <h3 className="text-2xl font-semibold text-center mb-2 text-amber-50/90 font-display">
          {podcast.name}
        </h3>
        <p className="text-sm text-amber-200/50">Archive from {podcast.archiveStartYear}</p>

        <div className="mt-2 text-sm text-amber-200/60 font-mono">
          Episodes: {podcast.episodeCount}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-transparent via-amber-200 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}
