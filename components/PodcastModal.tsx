import type { Podcast } from "@/lib/types";
import Image from "next/image";
import { X, Music } from "lucide-react";

type Props = {
  podcast: Podcast;
  onClose: () => void;
};

export default function PodcastModal({ podcast, onClose }: Props) {
  return (
    <div
      className="fixed inset-0 bg-zinc-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-zinc-950/95 rounded-xl border border-amber-400/20 max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl shadow-black/60"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative p-6 border-b border-amber-400/15 bg-zinc-950/40">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-zinc-900/60 hover:bg-zinc-900/80 rounded-full p-2 transition-colors border border-amber-200/10"
            aria-label="Close modal"
          >
            <X className="text-white" size={24} />
          </button>
          {podcast.imageUrl ? (
            <div className="relative w-28 h-28 mb-4">
              <Image
                src={podcast.imageUrl}
                alt={`${podcast.name} artwork`}
                fill
                className="rounded-lg object-cover border border-amber-200/20 shadow-lg shadow-black/40"
                sizes="112px"
              />
            </div>
          ) : (
            <div className="text-6xl mb-4">🎮</div>
          )}
          <h2 className="text-4xl font-semibold text-amber-200/90 mb-2 font-display">
            {podcast.name}
          </h2>
          <div className="flex items-center gap-4 text-amber-200/60 font-mono text-sm">
            <span>Archive from {podcast.archiveStartYear}</span> •
            <span>Episodes: {podcast.episodeCount}</span>
          </div>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          <p className="text-amber-50/70 mb-6 text-lg">{podcast.description}</p>

          <h3 className="text-2xl font-semibold text-amber-200/80 mb-4 font-mono flex items-center gap-2">
            <Music size={24} />
            Recent episodes
          </h3>

          <div className="space-y-3">
            {podcast.episodes.map((episode, index) => (
              <div
                key={index}
                className="bg-zinc-900/30 border border-amber-400/15 hover:border-amber-300/35 rounded-lg p-4 transition-colors cursor-pointer hover:bg-zinc-900/45"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="bg-amber-200/80 text-zinc-950 font-bold px-2 py-1 rounded text-sm font-mono">
                        EP {episode.num}
                      </span>
                      {episode.duration !== "N/A" && (
                        <span className="text-amber-200/40 text-sm font-mono">
                          {episode.duration}
                        </span>
                      )}
                    </div>
                    <h4 className="text-amber-50/90 font-semibold text-lg">{episode.title}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
