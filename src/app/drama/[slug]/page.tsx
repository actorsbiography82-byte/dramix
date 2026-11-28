import type { Metadata } from "next";
import Link from "next/link";
import { getSeriesBySlug, extractYouTubeId } from "../../../lib/wordpress";

type Props = {
  params: Promise<{ slug: string }>;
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

export default async function DramaSeriesPage({ params }: Props) {
  const { slug } = await params;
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
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={series.thumbnail}
                  alt={series.title}
                  className="w-full h-full object-cover"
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

      {/* Episodes Grid Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2.5">
              <span className="w-1.5 h-6 bg-red-600 rounded-full inline-block" />
              Available Episodes &amp; Media
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              Sorted newest first with latest releases at the top
            </p>
          </div>

          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-3 py-1.5 rounded-lg">
            {series.episodes.length} Items
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {series.episodes.map((ep) => {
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
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={poster}
                      alt={ep.title?.rendered ?? "Episode thumbnail"}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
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
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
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
      </section>
    </div>
  );
}
