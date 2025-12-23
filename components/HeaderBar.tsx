import type { SortBy } from "@/lib/types";
import { Search } from "lucide-react";

type Props = {
  searchTerm: string;
  onSearchTermChange: (value: string) => void;
  sortBy: SortBy;
  onSortByChange: (value: SortBy) => void;
};

export default function HeaderBar({
  searchTerm,
  onSearchTermChange,
  sortBy,
  onSortByChange,
}: Props) {
  return (
    <header className="bg-zinc-950/70 backdrop-blur border-b border-amber-400/20 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <h1 className="text-4xl md:text-7xl font-semibold text-amber-200/90 text-center mb-6 font-display tracking-tight">
          The Back Catalogue
        </h1>
        <p className="text-center text-amber-200/50 font-mono mb-6">
          A curated archive of retro game podcasts
        </p>

        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-200/60"
              size={20}
            />
            <input
              type="text"
              placeholder="Search podcasts..."
              value={searchTerm}
              onChange={(e) => onSearchTermChange(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-zinc-900/40 border border-amber-400/20 rounded-md text-amber-50 placeholder-amber-200/30 focus:outline-none focus:border-amber-300/60 focus:ring-2 focus:ring-amber-300/10 transition"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => onSortByChange(e.target.value as SortBy)}
            className="px-4 py-3 bg-zinc-900/40 border border-amber-400/20 rounded-md text-amber-50 focus:outline-none focus:border-amber-300/60 focus:ring-2 focus:ring-amber-300/10 transition cursor-pointer"
          >
            <option value="name" className="bg-zinc-950">
              Sort by Name
            </option>
            <option value="year" className="bg-zinc-950">
              Sort by Year
            </option>
            <option value="rating" className="bg-zinc-950">
              Sort by Rating
            </option>
          </select>
        </div>
      </div>
    </header>
  );
}
