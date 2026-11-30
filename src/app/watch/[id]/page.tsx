import type { Metadata } from "next";
import {
  getPostById,
  getEpisodesPaginated,
  extractYouTubeId,
} from "../../../lib/wordpress";
import WatchClient from "./WatchClient";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const post = await getPostById(id);

  if (!post) {
    return {
      title: "Episode Not Found — DRAMIX",
      description: "The requested drama episode could not be found on DRAMIX.",
    };
  }

  const rawTitle = post.title?.rendered ?? "Drama Episode";
  const title = `${rawTitle} — Watch Online in HD | DRAMIX`;
  const description =
    post.metaDescription?.trim() ||
    post.excerpt?.rendered?.trim() ||
    `Watch ${rawTitle} in Full HD quality on DRAMIX. Instant high-speed streaming for top ${post.category || "drama"} series.`;

  const videoId = extractYouTubeId(post.youtubeUrl || "");
  const ogImage =
    post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
    (videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : undefined);

  return {
    title,
    description,
    alternates: {
      canonical: `/watch/${id}`,
    },
    openGraph: {
      title,
      description,
      type: "video.episode",
      url: `https://dramix.dpdns.org/watch/${id}`,
      images: ogImage ? [{ url: ogImage, alt: rawTitle }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage ? [ogImage] : [],
    },
  };
}

export default async function WatchPage({ params }: Props) {
  const { id } = await params;
  const post = await getPostById(id);

  const relatedResult = post
    ? await getEpisodesPaginated({
        seriesSlug: post.seriesSlug || undefined,
        excludeId: post.id,
        page: 1,
        perPage: 12,
      })
    : { episodes: [], total: 0, totalPages: 1, currentPage: 1, hasMore: false };

  // If the series only had this single episode, fall back to latest general episodes
  const finalRelated =
    post && relatedResult.episodes.length === 0
      ? await getEpisodesPaginated({
          excludeId: post.id,
          page: 1,
          perPage: 12,
        })
      : relatedResult;

  const relatedPosts = finalRelated.episodes;

  const videoId = post ? extractYouTubeId(post.youtubeUrl || "") : "";
  const rawTitle = post?.title?.rendered ?? "Drama Episode";
  const rawDescription =
    post?.metaDescription?.trim() ||
    post?.excerpt?.rendered?.trim() ||
    "Watch this full drama episode online in HD quality on DRAMIX.";

  const thumbnailUrl =
    post?._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
    (videoId
      ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
      : "https://dramix.dpdns.org/favicon.ico");

  const videoSchema = post
    ? {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: rawTitle,
        description: rawDescription,
        thumbnailUrl: [thumbnailUrl],
        uploadDate: post.date || new Date().toISOString(),
        embedUrl: videoId ? `https://www.youtube-nocookie.com/embed/${videoId}` : undefined,
      }
    : null;

  const episodeSchema = post
    ? {
        "@context": "https://schema.org",
        "@type": "TVEpisode",
        name: rawTitle,
        description: rawDescription,
        partOfSeries: post.seriesName
          ? {
              "@type": "TVSeries",
              name: post.seriesName,
              url: `https://dramix.dpdns.org/drama/${post.seriesSlug || ""}`,
            }
          : undefined,
        image: thumbnailUrl,
      }
    : null;

  const breadcrumbSchema = post
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://dramix.dpdns.org",
          },
          ...(post.category
            ? [
                {
                  "@type": "ListItem",
                  position: 2,
                  name: post.category,
                  item: `https://dramix.dpdns.org/category/${(post.category || "drama")
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")}`,
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: rawTitle,
                  item: `https://dramix.dpdns.org/watch/${post.id}`,
                },
              ]
            : [
                {
                  "@type": "ListItem",
                  position: 2,
                  name: rawTitle,
                  item: `https://dramix.dpdns.org/watch/${post.id}`,
                },
              ]),
        ],
      }
    : null;

  return (
    <>
      {videoSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
        />
      )}
      {episodeSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(episodeSchema) }}
        />
      )}
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      )}
      <WatchClient
        id={id}
        initialPost={post}
        initialRelatedPosts={relatedPosts}
        initialHasMoreRelated={finalRelated.hasMore}
        initialRelatedSeriesSlug={
          relatedResult.episodes.length > 0 ? post?.seriesSlug : undefined
        }
      />
    </>
  );
}
