"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  extractYouTubeId,
  normalizeSeasonKey,
  type PaginatedEpisodesResult,
  type SeasonInfo,
  type WordPressPost,
} from "../../../lib/wordpress";

interface DramaEpisodesClientProps {
  seriesSlug: string;
  initialEpisodes: WordPressPost[];
  initialTotal: number;
  initialHasMore: boolean;
  seasons: SeasonInfo[];
  initialSeason?: string;
}

const EPISODES_PER_PAGE = 12;

export default function DramaEpisodesClient({
  seriesSlug,
  initialEpisodes,
  initialTotal,
  initialHasMore,
  seasons,
  initialSeason = "",
}: DramaEpisodesClientProps) {
  const router = useRouter();
  const [episodes, setEpisodes] = useState<WordPressPost[]>(initialEpisodes);
  const [total, setTotal] = useState<number>(initialTotal);
  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(initialHasMore);
  const [activeSeason, setActiveSeason] = useState<string>(initialSeason);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [switchingSeason, setSwitchingSeason] = useState<boolean>(false);

  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const loadingRef = useRef<boolean>(false);

  // Sync if props change (e.g. client navigation to ?season=2)
  useEffect(() => {
    setEpisodes(initialEpisodes);
    setTotal(initialTotal);
    setPage(1);
    setHasMore(initialHasMore);
    setActiveSeason(initialSeason);
  }, [initialEpisodes, initialTotal, initialHasMore, initialSeason]);

  const fetchBatch = useCallback(
    async (targetPage: number, seasonFilter: string, replace: boolean) => {
      if (loadingRef.current) return;
      loadingRef.current = true;
      if (replace) {
        setSwitchingSeason(true);
      } else {
        setLoadingMore(true);
      }

      try {
        const params = new URLSearchParams({
          seriesSlug,
          page: String(targetPage),
          perPage: String(EPISODES_PER_PAGE),
        });
        if (seasonFilter) {
          params.set("season", seasonFilter);
        }

        const res = await fetch(`/api/episodes?${params.toString()}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as PaginatedEpisodesResult;

        setEpisodes((prev) => {
          if (replace) return data.episodes;
          const seen = new Set(prev.map((p) => p.id));
          const uniqueNext = data.episodes.filter((p) => !seen.has(p.id));
          return [...prev, ...uniqueNext];
        });
        setTotal(data.total);
        setPage(data.currentPage);
        setHasMore(data.hasMore);
      } catch (err) {
        console.error("Failed to fetch episodes batch:", err);
      } finally {
        loadingRef.current = false;
        setLoadingMore(false);
        setSwitchingSeason(false);
      }
    },
    [seriesSlug]
  );

  const handleLoadMore = useCallback(() => {
    if (!hasMore || loadingRef.current) return;
    fetchBatch(page + 1, activeSeason, false);
  }, [hasMore, page, activeSeason, fetchBatch]);

  const handleSeasonSelect = (seasonSlug: string) => {
    const normalizedCurrent = normalizeSeasonKey(activeSeason);
    const normalizedNext = normalizeSeasonKey(seasonSlug);
    if (normalizedCurrent === normalizedNext) return;

    setActiveSeason(seasonSlug);
    const nextUrl = seasonSlug
      ? `/drama/${seriesSlug}?season=${encodeURIComponent(seasonSlug)}`
      : `/drama/${seriesSlug}`;
    router.replace(nextUrl, { scroll: false });
    fetchBatch(1, seasonSlug, true);
  };

  // Infinite Scroll via Intersection Observer
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && hasMore && !loadingRef.current) {
          handleLoadMore();
        }
      },
      { rootMargin: "240px 0px" }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, handleLoadMore]);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2.5">
            <span className="w-1.5 h-6 bg-red-600 rounded-full inline-block" />
            Available Episodes &amp; Media
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
            Sorted newest first with latest releases at the top
          </p>
        </div>

        <span className="self-start sm:self-auto text-xs font-semibold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-3 py-1.5 rounded-lg">
          Showing {episodes.length} of {total} {total === 1 ? "Item" : "Items"}
        </span>
      </div>

      {/* Season Filter Tabs (shown when series has seasons) */}
      {seasons.length > 0 && (
        <div
          className="flex items-center gap-2 overflow-x-auto pb-2 mb-8 scrollbar-thin"
          role="tablist"
          aria-label="Drama Seasons"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!activeSeason}
            onClick={() => handleSeasonSelect("")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
              !activeSeason
                ? "bg-red-600 text-white shadow-glow-red"
                : "bg-white dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:border-red-500/50"
            }`}
          >
            All Seasons
          </button>

          {seasons.map((season) => {
            const isSelected =
              normalizeSeasonKey(activeSeason) === normalizeSeasonKey(season.slug);
            return (
              <button
                key={season.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSeasonSelect(season.slug)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all inline-flex items-center gap-1.5 ${
                  isSelected
                    ? "bg-red-600 text-white shadow-glow-red"
                    : "bg-white dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:border-red-500/50"
                }`}
              >
                <span>{season.name}</span>
                {season.episodeCount > 0 && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {season.episodeCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Episode Grid or Loading Skeleton when switching seasons */}
      {switchingSeason ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-2xl overflow-hidden bg-white dark:bg-[#111522] border border-slate-200 dark:border-white/5 animate-pulse"
            >
              <div className="aspect-video w-full bg-slate-200 dark:bg-white/10" />
              <div className="p-4 space-y-3">
                <div className="h-4 bg-slate-200 dark:bg-white/10 rounded w-3/4" />
                <div className="h-3 bg-slate-200 dark:bg-white/10 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : episodes.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-[#111522] border border-slate-200 dark:border-white/5 rounded-2xl">
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            No episodes found for this season yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {episodes.map((ep) => {
            const epImg = ep._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
            const videoId = extractYouTubeId(ep.youtubeUrl || "");
            const poster =
              epImg ||
              (videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : "");

            const formattedDate = ep.date
              ? new Date(ep.date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
              : "Latest";

            return (
              <Link
                key={ep.id}
                href={`/watch/${ep.id}`}
                className="group flex flex-col h-full bg-white dark:bg-[#111522] hover:bg-slate-50 dark:hover:bg-[#151b2c] border border-slate-200 dark:border-white/5 hover:border-red-500/50 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                  {poster ? (
                    <Image
                      src={poster}
                      alt={ep.title?.rendered ?? "Episode thumbnail"}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      loading="lazy"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-black text-slate-500 font-bold text-sm tracking-wider">
                      DRAMIX HD
                    </div>
                  )}

                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 backdrop-blur-[2px] transition-all duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                      <svg className="w-6 h-6 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>

                  <span className="absolute top-2.5 right-2.5 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-red-600 text-white tracking-wider shadow-md">
                    HD
                  </span>
                </div>

                <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors line-clamp-2 leading-snug">
                      {ep.title?.rendered ?? ""}
                    </h3>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      {formattedDate}
                    </span>
                    <span className="text-red-600 dark:text-red-400 group-hover:translate-x-1 transition-transform inline-flex items-center font-semibold">
                      Watch
                      <svg className="w-3.5 h-3.5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* Loading More Skeleton */}
      {loadingMore && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-2xl overflow-hidden bg-white dark:bg-[#111522] border border-slate-200 dark:border-white/5 animate-pulse"
            >
              <div className="aspect-video w-full bg-slate-200 dark:bg-white/10" />
              <div className="p-4 space-y-3">
                <div className="h-4 bg-slate-200 dark:bg-white/10 rounded w-3/4" />
                <div className="h-3 bg-slate-200 dark:bg-white/10 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Intersection Observer Sentinel & Load More Fallback Button */}
      {hasMore && !switchingSeason && (
        <div ref={sentinelRef} className="mt-10 flex flex-col items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleLoadMore}
            disabled={loadingMore}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-white/5 hover:bg-red-600 hover:text-white dark:hover:bg-red-600 text-slate-800 dark:text-white border border-slate-200 dark:border-white/10 hover:border-red-600 font-semibold text-sm shadow-sm transition-all disabled:opacity-60"
          >
            {loadingMore ? (
              <>
                <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                <span>Loading Episodes...</span>
              </>
            ) : (
              <span>Load More Episodes</span>
            )}
          </button>
        </div>
      )}
    </section>
  );
}
