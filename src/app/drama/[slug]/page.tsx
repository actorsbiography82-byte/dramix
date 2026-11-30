import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  getSeriesBySlug,
  getEpisodesPaginated,
  getSeasonsForSeries,
} from "../../../lib/wordpress";
import DramaEpisodesClient from "./DramaEpisodesClient";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ season?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const series = await getSeriesBySlug(slug);

  if (!series) {
    return {
      title: "Drama Series Not Found — DRAMIX",
      description: "The requested drama series could not be found on DRAMIX.",
    };
  }

  const title = `${series.title} — Watch All Episodes in HD | DRAMIX`;
  const description =
    series.metaDescription?.trim() ||
    series.description?.trim() ||
    `Stream all latest episodes of ${series.title} in Full HD quality on DRAMIX. Watch top ${series.category} episodes online with daily updates.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/drama/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: "video.tv_show",
      url: `https://dramix.dpdns.org/drama/${slug}`,
      images: series.thumbnail ? [{ url: series.thumbnail, alt: series.title }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: series.thumbnail ? [series.thumbnail] : [],
    },
  };
}

export default async function DramaSeriesPage({ params, searchParams }: Props) {
  const [{ slug }, resolvedSearchParams] = await Promise.all([params, searchParams]);
  const initialSeason = resolvedSearchParams?.season || "";
  const series = await getSeriesBySlug(slug);

  if (!series) {
    return (
      <div className="w-full min-h-[75vh] flex flex-col items-center justify-center bg-slate-50 dark:bg-[#0a0d14] text-slate-900 dark:text-white px-4 text-center">
        <div className="w-16 h-16 rounded-full bg-slate-200 dark:bg-white/5 border border-slate-300 dark:border-white/10 flex items-center justify-center text-slate-400 mb-4">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-bold">Drama Series Not Found</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-sm">
          The requested drama series could not be found or has not been listed yet.
        </p>
        <Link
          href="/"
          className="mt-6 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-semibold transition-colors shadow-glow-red"
        >
          Browse All Dramas
        </Link>
      </div>
    );
  }

  const [paginatedEpisodes, seasons] = await Promise.all([
    getEpisodesPaginated({
      seriesSlug: series.slug,
      season: initialSeason || undefined,
      page: 1,
      perPage: 12,
    }),
    series.seasons && series.seasons.length > 0
      ? Promise.resolve(series.seasons)
      : getSeasonsForSeries(series.slug, series.episodes),
  ]);

  const seriesSchema = {
    "@context": "https://schema.org",
    "@type": "TVSeries",
    name: series.title,
    description: series.metaDescription || series.description || `Watch all episodes of ${series.title} on DRAMIX.`,
    genre: series.category,
    image: series.thumbnail || "https://dramix.dpdns.org/favicon.ico",
    numberOfEpisodes: series.episodeCount,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://dramix.dpdns.org",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: series.category,
        item: `https://dramix.dpdns.org/category/${series.categorySlug}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: series.title,
        item: `https://dramix.dpdns.org/drama/${series.slug}`,
      },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${series.title} Episodes`,
    itemListElement: series.episodes.map((ep, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: ep.title?.rendered ?? "Episode",
      url: `https://dramix.dpdns.org/watch/${ep.id}`,
    })),
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 dark:bg-[#0a0d14] text-slate-900 dark:text-white transition-colors duration-250">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(seriesSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      {/* Series Hero Banner */}
      <section className="relative overflow-hidden pt-12 pb-16 border-b border-slate-200 dark:border-white/5 bg-slate-100/70 dark:bg-radial-gradient">
        {/* Background ambient spotlight */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-red-600/15 blur-[120px] rounded-full pointer-events-none -z-10" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-6">
            <Link href="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              href={`/category/${series.categorySlug}`}
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              {series.category}
            </Link>
            <span>/</span>
            <span className="text-red-600 dark:text-red-400 font-semibold">{series.title}</span>
          </nav>

          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            {/* Series Poster Card */}
            <div className="w-48 sm:w-56 md:w-64 flex-shrink-0 aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-white/10 relative bg-slate-900">
              {series.thumbnail ? (
                <Image
                  src={series.thumbnail}
                  alt={series.title}
                  fill
                  sizes="(max-width: 640px) 192px, (max-width: 768px) 224px, 256px"
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-black text-slate-500 font-bold text-base tracking-wider text-center p-4">
                  {series.title}
                </div>
              )}
            </div>

            {/* Series Details */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-3">
                <Link
                  href={`/category/${series.categorySlug}`}
                  className="text-xs font-semibold px-3 py-1 rounded-full bg-red-50 dark:bg-red-600/20 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-500/30 hover:bg-red-100 dark:hover:bg-red-600/30 transition-colors"
                >
                  {series.category}
                </Link>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-slate-300">
                  {series.episodeCount} {series.episodeCount === 1 ? "Episode" : "Episodes"} Available
                </span>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30">
                  Full HD
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-4 leading-tight">
                {series.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mb-6">
                {series.description ||
                  `Stream all full episodes of ${series.title} online in HD quality on DRAMIX. Updated regularly with the latest releases.`}
              </p>

              {series.episodes.length > 0 && (
                <Link
                  href={`/watch/${series.episodes[0].id}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-sm shadow-glow-red transition-all transform hover:scale-105"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  <span>Play Latest Episode</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Paginated Episodes Grid Section with Season Tabs & Infinite Scroll */}
      <DramaEpisodesClient
        seriesSlug={series.slug}
        initialEpisodes={paginatedEpisodes.episodes}
        initialTotal={paginatedEpisodes.total}
        initialHasMore={paginatedEpisodes.hasMore}
        seasons={seasons}
        initialSeason={initialSeason}
      />
    </div>
  );
}
