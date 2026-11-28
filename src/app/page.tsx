import type { Metadata } from "next";
import HomeClient from "./HomeClient";
import { getPosts } from "../lib/wordpress";

export const metadata: Metadata = {
  title: "DRAMIX — Stream the World's Dramas in Full HD",
  description:
    "Stream top trending Pakistani, Turkish, Indian, and Korean drama series and latest episodes in breathtaking high definition. Free, fast, and updated daily.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "DRAMIX — Stream the World's Dramas in Full HD",
    description:
      "Instant streaming for top Pakistani, Turkish, Indian, and Korean dramas. Updated daily with newest episodes in crystal-clear quality.",
    type: "website",
    url: "https://dramix.dpdns.org/",
  },
  twitter: {
    card: "summary_large_image",
    title: "DRAMIX — Stream the World's Dramas in Full HD",
    description:
      "Instant streaming for top Pakistani, Turkish, Indian, and Korean dramas.",
  },
};

export default async function Page() {
  const initialPosts = await getPosts();

  // Structured Data (JSON-LD) for Search Engines
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "DRAMIX",
    url: "https://dramix.dpdns.org",
    description:
      "Stream top trending Pakistani, Turkish, Indian, and Korean drama series and latest episodes in Full HD.",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://dramix.dpdns.org/?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "DRAMIX",
    url: "https://dramix.dpdns.org",
    logo: "https://dramix.dpdns.org/favicon.ico",
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Latest Drama Episodes",
    itemListElement: initialPosts.slice(0, 16).map((post, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: post.title?.rendered ?? "Drama Episode",
      url: `https://dramix.dpdns.org/watch/${post.id}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <HomeClient initialPosts={initialPosts} />
    </>
  );
}
