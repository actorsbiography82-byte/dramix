import type { Metadata } from "next";
import { getCategoryPosts } from "../../../lib/wordpress";
import CategoryClient from "./CategoryClient";

type Props = {
  params: Promise<{ slug: string }>;
};

const CATEGORY_NAMES: Record<string, string> = {
  "pakistani-drama": "Pakistani Drama",
  "turkish-drama": "Turkish Drama",
  "indian-drama": "Indian Drama",
  "korean-drama": "Korean Drama",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const normalizedName =
    CATEGORY_NAMES[slug.toLowerCase()] ||
    slug
      .replace(/-/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());

  const title = `${normalizedName} — Watch Latest Episodes in Full HD | DRAMIX`;
  const description = `Stream the newest ${normalizedName} episodes and series online for free in 1080p Full HD on DRAMIX. Updated daily with fastest streaming links.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/category/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: `https://dramix.dpdns.org/category/${slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const initialPosts = await getCategoryPosts(slug);

  const formattedTitle =
    CATEGORY_NAMES[slug.toLowerCase()] ||
    slug
      .replace(/-/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());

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
        name: formattedTitle,
        item: `https://dramix.dpdns.org/category/${slug}`,
      },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${formattedTitle} Episodes`,
    itemListElement: initialPosts.slice(0, 20).map((post, index) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <CategoryClient
        categorySlug={slug}
        formattedTitle={formattedTitle}
        initialPosts={initialPosts}
      />
    </>
  );
}
