"use client";

import { useEffect, useMemo, useState } from "react";
import HeaderBar from "@/components/HeaderBar";
import PodcastGrid from "@/components/PodcastGrid";
import PodcastModal from "@/components/PodcastModal";
import type { Podcast, SortBy } from "@/lib/types";
import { PODCAST_FEEDS } from "@/lib/podcastFeeds";
import { parsePodcastFromRssJson } from "@/lib/rss";
import { Loader } from "lucide-react";

export default function RetroPodcastSite() {
  const [selectedPodcast, setSelectedPodcast] = useState<Podcast | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<SortBy>("name");
  const [podcasts, setPodcasts] = useState<Podcast[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPodcasts = async () => {
      setLoading(true);
      setError(null);

      const fetched: Podcast[] = [];
      let hadAnyFailures = false;

      for (const feed of PODCAST_FEEDS) {
        try {
          const response = await fetch(`/api/rss?url=${encodeURIComponent(feed.rssUrl)}`);
          if (!response.ok) throw new Error(`API error ${response.status}`);
          const data: unknown = await response.json();

          fetched.push(parsePodcastFromRssJson(feed, data));
        } catch (err) {
          console.error(`Error fetching ${feed.name}:`, err);
          hadAnyFailures = true;

          fetched.push({
            id: feed.id,
            name: feed.name,
            description: feed.fallback.description,
            archiveStartYear: feed.fallback.year,
            episodeCount: 0,
            color: feed.color,
            imageUrl: undefined,
            episodes: [{ num: 1, title: "Unable to load episodes", duration: "N/A" }],
          });
        }
      }
      console.log(fetched, "<<<<<<fetched");

      if (hadAnyFailures) setError("Some feeds failed to load.");
      setPodcasts(fetched);
      setLoading(false);
    };

    fetchPodcasts();
  }, []);

  const filteredAndSorted = useMemo(() => {
    const q = searchTerm.toLowerCase();
    const result = podcasts.filter(
      (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    );

    result.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "year":
          return b.year - a.year;
        case "rating":
          return b.rating - a.rating;
      }
    });

    return result;
  }, [podcasts, searchTerm, sortBy]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <HeaderBar
        searchTerm={searchTerm}
        onSearchTermChange={setSearchTerm}
        sortBy={sortBy}
        onSortByChange={setSortBy}
      />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader className="text-amber-200 animate-spin mb-4" size={64} />
            <p className="text-2xl text-amber-200 font-mono">Loading podcasts...</p>
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-2xl text-red-400 font-mono">Error loading podcasts</p>
            <p className="text-amber-300 mt-2">{error}</p>
          </div>
        ) : (
          <PodcastGrid podcasts={filteredAndSorted} onSelect={setSelectedPodcast} />
        )}

        {!loading && filteredAndSorted.length === 0 && (
          <div className="text-center py-20">
            <p className="text-3xl text-cyan-400 font-mono">No podcasts found :(</p>
          </div>
        )}
      </main>

      {selectedPodcast && (
        <PodcastModal podcast={selectedPodcast} onClose={() => setSelectedPodcast(null)} />
      )}
    </div>
  );
}
