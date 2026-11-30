"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  getPostById,
  extractYouTubeId,
  type PaginatedEpisodesResult,
  type WordPressPost,
} from "../../../lib/wordpress";

interface WatchClientProps {
  id: string;
  initialPost: WordPressPost | null;
  initialRelatedPosts?: WordPressPost[];
  initialHasMoreRelated?: boolean;
  initialRelatedSeriesSlug?: string;
}

export default function WatchClient({
  id,
  initialPost,
  initialRelatedPosts = [],
  initialHasMoreRelated = false,
  initialRelatedSeriesSlug,
}: WatchClientProps) {
  const [post, setPost] = useState<WordPressPost | null>(initialPost);
  const [relatedPosts, setRelatedPosts] = useState<WordPressPost[]>(initialRelatedPosts);
  const [relatedPage, setRelatedPage] = useState<number>(1);
  const [hasMoreRelated, setHasMoreRelated] = useState<boolean>(initialHasMoreRelated);
  const [loadingMoreRelated, setLoadingMoreRelated] = useState<boolean>(false);
  const [relatedSeriesSlug, setRelatedSeriesSlug] = useState<string | undefined>(
    initialRelatedSeriesSlug
  );
  const [loading, setLoading] = useState(!initialPost);
  const [copied, setCopied] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const loadingMoreRef = useRef<boolean>(false);

  useEffect(() => {
    if (!id || initialPost) return;
    let isMounted = true;

    async function loadData() {
      setLoading(true);
      try {
        const currentPost = await getPostById(id);
        if (!isMounted) return;
        setPost(currentPost);

        if (currentPost) {
          const params = new URLSearchParams({
            excludeId: String(currentPost.id),
            page: "1",
            perPage: "12",
          });
          if (currentPost.seriesSlug) {
            params.set("seriesSlug", currentPost.seriesSlug);
          }

          const res = await fetch(`/api/episodes?${params.toString()}`);
          if (res.ok && isMounted) {
            const data = (await res.json()) as PaginatedEpisodesResult;
            if (data.episodes.length > 0) {
              setRelatedPosts(data.episodes);
              setHasMoreRelated(data.hasMore);
              setRelatedSeriesSlug(currentPost.seriesSlug);
            } else if (currentPost.seriesSlug) {
              const fallbackRes = await fetch(
                `/api/episodes?excludeId=${encodeURIComponent(String(currentPost.id))}&page=1&perPage=12`
              );
              if (fallbackRes.ok && isMounted) {
                const fallbackData = (await fallbackRes.json()) as PaginatedEpisodesResult;
                setRelatedPosts(fallbackData.episodes);
                setHasMoreRelated(fallbackData.hasMore);
                setRelatedSeriesSlug(undefined);
              }
            }
          }
        }
      } catch (error) {
        console.error("Error loading episode:", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      isMounted = false;
    };
  }, [id, initialPost]);

  const handleLoadMoreRelated = useCallback(async () => {
    if (!hasMoreRelated || loadingMoreRef.current || !post) return;
    loadingMoreRef.current = true;
    setLoadingMoreRelated(true);

    try {
      const nextPage = relatedPage + 1;
      const params = new URLSearchParams({
        excludeId: String(post.id),
        page: String(nextPage),
        perPage: "12",
      });
      if (relatedSeriesSlug) {
        params.set("seriesSlug", relatedSeriesSlug);
      }

      const res = await fetch(`/api/episodes?${params.toString()}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as PaginatedEpisodesResult;

      setRelatedPosts((prev) => {
        const seen = new Set(prev.map((p) => p.id));
        const uniqueNext = data.episodes.filter((p) => !seen.has(p.id));
        return [...prev, ...uniqueNext];
      });
      setRelatedPage(data.currentPage);
      setHasMoreRelated(data.hasMore);
    } catch (err) {
      console.error("Error loading more episodes:", err);
    } finally {
      loadingMoreRef.current = false;
      setLoadingMoreRelated(false);
    }
  }, [hasMoreRelated, relatedPage, post, relatedSeriesSlug]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasMoreRelated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && hasMoreRelated && !loadingMoreRef.current) {
          handleLoadMoreRelated();
        }
      },
      { rootMargin: "240px 0px" }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMoreRelated, handleLoadMoreRelated]);

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  if (loading) {
    return (
      <div className="w-full min-h-[75vh] flex flex-col items-center justify-center bg-slate-50 dark:bg-[#0a0d14] text-slate-900 dark:text-white px-4">
        <div className="w-12 h-12 border-4 border-red-600/30 border-t-red-600 rounded-full animate-spin mb-4" />
        <h2 className="text-xl font-bold">Loading Episode...</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Preparing theater video player</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="w-full min-h-[75vh] flex flex-col items-center justify-center bg-slate-50 dark:bg-[#0a0d14] text-slate-900 dark:text-white px-4 text-center">
        <div className="w-16 h-16 rounded-full bg-slate-200 dark:bg-white/5 border border-slate-300 dark:border-white/10 flex items-center justify-center text-slate-400 mb-4">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold">Episode Not Found</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-sm">
          The requested drama episode could not be located or may have been removed.
        </p>
        <Link
          href="/"
          className="mt-6 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-semibold transition-colors shadow-glow-red"
        >
          Return to Home
        </Link>
      </div>
    );
  }

  // Extract and validate YouTube ID strictly
  const youtubeId = extractYouTubeId(post.youtubeUrl || "");
  const formattedDate = post.date
    ? new Date(post.date).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "Recently Added";

  // Clean description string without HTML tags
  const rawDescription =
    post.metaDescription ||
    post.excerpt?.rendered ||
    post.content?.rendered?.replace(/<[^>]*>?/gm, "").trim() ||
    "Watch this full drama episode online in HD quality on DRAMIX.";

  const categorySlug = (post.category || "drama")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");

  return (
    <div className="w-full min-h-screen bg-slate-50 dark:bg-[#0a0d14] text-slate-900 dark:text-white transition-colors duration-250">
      {/* Ambient background glow */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[300px] bg-red-600/10 blur-[130px] rounded-full pointer-events-none -z-10" />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-6">
          <Link href="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          {post.category && (
            <>
              <Link
                href={`/category/${categorySlug}`}
                className="hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                {post.category}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="text-slate-700 dark:text-slate-300 truncate max-w-xs sm:max-w-md">
            {post.title?.rendered}
          </span>
        </nav>

        {/* Video Player Theater Container */}
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black border border-slate-300 dark:border-white/10 shadow-2xl mb-8 group">
          {youtubeId ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`}
              title={post.title?.rendered ?? "Drama Player"}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-presentation"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
              <div className="w-16 h-16 rounded-full bg-red-600/20 text-red-500 flex items-center justify-center mb-3">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold">Video Player Ready</h3>
              <p className="text-sm text-slate-400 mt-1 max-w-md">
                Stream is loading or the episode link will play here shortly.
              </p>
            </div>
          )}
        </div>

        {/* Episode Info & Action Bar */}
        <div className="bg-white dark:bg-[#101420] border border-slate-200 dark:border-white/10 rounded-2xl p-6 sm:p-8 mb-12 shadow-md dark:shadow-xl transition-colors">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="flex-1">
              {/* Category & Status Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {post.category && (
                  <Link
                    href={`/category/${categorySlug}`}
                    className="text-xs font-semibold px-3 py-1 rounded-full bg-red-50 dark:bg-red-600/20 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-500/30 hover:bg-red-100 dark:hover:bg-red-600/30 transition-colors"
                  >
                    {post.category}
                  </Link>
                )}
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30">
                  Full HD 1080p
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 ml-1">
                  <svg className="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {formattedDate}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                {post.title?.rendered ?? ""}
              </h1>
            </div>

            {/* Quick Share Button */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleShare}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-sm font-semibold text-slate-700 dark:text-white transition-colors shadow-sm"
              >
                <svg className="w-4 h-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                <span>{copied ? "Link Copied!" : "Share Episode"}</span>
              </button>
            </div>
          </div>

          {/* Synopsis / Description */}
          <div className="mt-6 pt-6 border-t border-slate-200 dark:border-white/10">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Episode Synopsis
            </h3>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-4xl">
              {rawDescription}
            </p>
          </div>
        </div>

        {/* Up Next / More Like This Section */}
        {relatedPosts.length > 0 && (
          <section className="mt-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2.5">
                  <span className="w-1.5 h-6 bg-red-600 rounded-full inline-block" />
                  More Like This
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Explore other high-rated drama episodes
                </p>
              </div>

              <Link
                href="/"
                className="text-xs font-semibold text-red-600 dark:text-red-400 hover:underline"
              >
                View All →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {relatedPosts.map((rel) => {
                const relImg = rel._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
                return (
                  <Link
                    key={rel.id}
                    href={`/watch/${rel.id}`}
                    className="group bg-white dark:bg-[#111522] border border-slate-200 dark:border-white/5 hover:border-red-500/50 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    <div className="relative aspect-video w-full bg-slate-900 overflow-hidden">
                      {relImg ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={relImg}
                          alt={rel.title?.rendered ?? "Related Episode"}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-600 text-xs font-bold">
                          DRAMIX
                        </div>
                      )}
                    </div>
                    <div className="p-3">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-red-500 transition-colors line-clamp-1">
                        {rel.title?.rendered}
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                        {rel.category || "Drama"}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
