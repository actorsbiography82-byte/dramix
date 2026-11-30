export interface WordPressTerm {
  id: number;
  name: string;
  slug: string;
  taxonomy: string;
  parent?: number;
}

export interface WordPressPost {
  id: number;
  date: string;
  slug: string;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  excerpt?: {
    rendered: string;
  };
  featured_media?: number;
  categories?: number[];
  category?: string;
  youtubeUrl?: string;
  seriesName?: string;
  seriesSlug?: string;
  metaDescription?: string;
  meta_description?: string;
  tags?: number[];
  _embedded?: {
    "wp:featuredmedia"?: Array<{
      source_url: string;
      alt_text?: string;
    }>;
    "wp:term"?: Array<Array<WordPressTerm>>;
  };
}

export type WordPressEpisode = WordPressPost;

export interface WordPressCategory {
  id: number;
  count: number;
  description: string;
  link: string;
  name: string;
  slug: string;
  taxonomy: string;
  parent: number;
}

export interface WordPressDramaSeriesTerm {
  id: number;
  count: number;
  description: string;
  link: string;
  name: string;
  slug: string;
  taxonomy: string;
  parent: number;
}

export interface SeasonInfo {
  id?: number;
  name: string;
  slug: string;
  seasonNumber?: number;
  episodeCount: number;
}

export interface PaginatedEpisodesResult {
  episodes: WordPressPost[];
  total: number;
  totalPages: number;
  currentPage: number;
  hasMore: boolean;
}

export const WP_BASE_URL =
  process.env.NEXT_PUBLIC_WORDPRESS_URL ||
  process.env.WORDPRESS_URL ||
  "https://api.dramix.dpdns.org";

export interface DramaItem {
  id: number;
  title: string;
  slug: string;
  seriesName?: string;
  seriesSlug?: string;
  category: string;
  youtubeUrl: string;
  thumbnail: string;
  description: string;
  metaDescription?: string;
  meta_description?: string;
  date: string;
}

/**
 * Direct Google Sheet CSV Export URL.
 * Configurable via NEXT_PUBLIC_SHEET_CSV_URL.
 */
export const GOOGLE_SHEET_CSV_URL =
  process.env.NEXT_PUBLIC_SHEET_CSV_URL ||
  "https://docs.google.com/spreadsheets/d/1gQ3m41KXpKoj394DG0jab5k86Mqjd8hOSlZsBbm_KWo/export?format=csv";

// Fallback seed data used if the Google Sheet link requires sign-in or is temporarily unavailable
const FALLBACK_DRAMAS: DramaItem[] = [
  {
    id: 1,
    title: "Atish — Episode 1",
    slug: "atish-episode-1",
    category: "Pakistani Drama",
    youtubeUrl: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
    thumbnail: "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?q=80&w=600&auto=format&fit=crop",
    description: "Watch Atish Episode 1 in Full HD. Stream top Pakistani drama episodes online.",
    metaDescription: "Stream Atish Episode 1 and full drama series online in 1080p Full HD on DRAMIX. Updated daily with new episodes.",
    meta_description: "Stream Atish Episode 1 and full drama series online in 1080p Full HD on DRAMIX. Updated daily with new episodes.",
    date: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Kurulus Osman — Episode 1",
    slug: "kurulus-osman-episode-1",
    category: "Turkish Drama",
    youtubeUrl: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
    thumbnail: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=600&auto=format&fit=crop",
    description: "The epic historical Turkish series continues. Watch Kurulus Osman Episode 1.",
    metaDescription: "Watch Kurulus Osman all episodes with English and Urdu subtitles in Full HD on DRAMIX. The epic Turkish historical drama.",
    meta_description: "Watch Kurulus Osman all episodes with English and Urdu subtitles in Full HD on DRAMIX. The epic Turkish historical drama.",
    date: new Date().toISOString(),
  },
  {
    id: 3,
    title: "Anupamaa — Latest Episode",
    slug: "anupamaa-latest-episode",
    category: "Indian Drama",
    youtubeUrl: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
    thumbnail: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=600&auto=format&fit=crop",
    description: "Watch the latest high-voltage drama unfold in Anupamaa.",
    metaDescription: "Stream the latest high-voltage episodes of Anupamaa in Full HD on DRAMIX. Watch Hindi serial drama online free.",
    meta_description: "Stream the latest high-voltage episodes of Anupamaa in Full HD on DRAMIX. Watch Hindi serial drama online free.",
    date: new Date().toISOString(),
  },
  {
    id: 4,
    title: "Queen of Tears — Episode 1",
    slug: "queen-of-tears-episode-1",
    category: "Korean Drama",
    youtubeUrl: "https://www.youtube.com/watch?v=ScMzIvxBSi4",
    thumbnail: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=600&auto=format&fit=crop",
    description: "Experience the heartwarming romance and challenges in Queen of Tears.",
    metaDescription: "Experience Queen of Tears K-Drama full episodes online in Full HD with subtitles on DRAMIX.",
    meta_description: "Experience Queen of Tears K-Drama full episodes online in Full HD with subtitles on DRAMIX.",
    date: new Date().toISOString(),
  },
];

/**
 * Extracts a YouTube video ID from standard YouTube URLs, short URLs, or embed links.
 */
export function extractYouTubeId(url: string): string {
  if (!url) return "";
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/i,
  );
  if (match) return match[1];
  if (/^[\w-]{11}$/.test(url.trim())) return url.trim();
  return "";
}

/**
 * Builds a responsive YouTube iframe video player.
 */
export function getYouTubeEmbed(urlOrId: string): string {
  const id = extractYouTubeId(urlOrId);
  if (!id) return "";
  return `<iframe width="100%" height="480" src="https://www.youtube.com/embed/${id}?autoplay=0&rel=0" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="border-radius:12px; width:100%; aspect-ratio:16/9; max-height: 560px;"></iframe>`;
}

/**
 * Robust CSV parser supporting quoted strings with commas and linebreaks.
 */
function parseCSV(text: string): Record<string, string>[] {
  const lines: string[][] = [];
  let currentRow: string[] = [];
  let currentField = "";
  let insideQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (char === '"') {
      if (insideQuotes && nextChar === '"') {
        currentField += '"';
        i++;
      } else {
        insideQuotes = !insideQuotes;
      }
    } else if (char === "," && !insideQuotes) {
      currentRow.push(currentField.trim());
      currentField = "";
    } else if ((char === "\r" || char === "\n") && !insideQuotes) {
      if (char === "\r" && nextChar === "\n") i++;
      currentRow.push(currentField.trim());
      if (currentRow.some((f) => f.length > 0)) {
        lines.push(currentRow);
      }
      currentRow = [];
      currentField = "";
    } else {
      currentField += char;
    }
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField.trim());
    if (currentRow.some((f) => f.length > 0)) {
      lines.push(currentRow);
    }
  }

  if (lines.length < 2) return [];

  // Normalize headers (lowercase and alpha-numeric only: id, title, slug, category, youtubeurl, thumbnail, description)
  const headers = lines[0].map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ""));
  const rows: Record<string, string>[] = [];

  for (let i = 1; i < lines.length; i++) {
    const row = lines[i];
    if (row.length === 0 || !row.some((c) => c.length > 0)) continue;

    const rowData: Record<string, string> = {};
    row.forEach((val, idx) => {
      const header = headers[idx];
      if (header) {
        rowData[header] = val;
      }
    });

    if (rowData.title || rowData.id || rowData.youtubeurl) {
      rows.push(rowData);
    }
  }

  return rows;
}

/**
 * Maps a drama record into WordPressPost structure for frontend compatibility.
 */
function mapDramaToPost(item: DramaItem): WordPressPost {
  const videoId = extractYouTubeId(item.youtubeUrl);
  const posterUrl =
    item.thumbnail ||
    (videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : "");

  const embedHtml = item.youtubeUrl ? getYouTubeEmbed(item.youtubeUrl) : "";
  const contentHtml = embedHtml
    ? `${embedHtml}<div style="margin-top: 16px; font-size: 15px; color: #475569; line-height: 1.6;">${item.description}</div>`
    : `<p>${item.description}</p>`;

  const categorySlug = (item.category || "General")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const seriesName = item.seriesName || extractSeriesName(item.title);
  const seriesSlug = item.seriesSlug || extractSeriesSlug(seriesName);

  return {
    id: item.id,
    date: item.date || new Date().toISOString(),
    slug: item.slug || (item.title ? item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") : String(item.id)),
    title: {
      rendered: item.title,
    },
    content: {
      rendered: contentHtml,
    },
    excerpt: {
      rendered: item.description,
    },
    category: item.category,
    youtubeUrl: item.youtubeUrl,
    seriesName,
    seriesSlug,
    metaDescription: item.metaDescription || item.meta_description || item.description || "",
    meta_description: item.meta_description || item.metaDescription || item.description || "",
    categories: [item.id],
    _embedded: {
      "wp:featuredmedia": posterUrl ? [{ source_url: posterUrl }] : [],
      "wp:term": [
        [
          {
            id: item.id,
            name: item.category || "Drama",
            slug: categorySlug,
            taxonomy: "category",
          },
        ],
      ],
    },
  };
}

/**
 * Sorts items in descending order (newest first).
 * Prioritizes:
 * 1. Timestamp date (if distinct by more than 1 minute)
 * 2. Numeric ID descending (latest row added to sheet comes first)
 */
export function sortNewestFirst<T extends { id?: number; date?: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    // 1. If explicit dates are provided and differ by more than 1 minute
    if (a.date && b.date) {
      const timeA = new Date(a.date).getTime();
      const timeB = new Date(b.date).getTime();
      if (!isNaN(timeA) && !isNaN(timeB) && Math.abs(timeA - timeB) > 60000) {
        return timeB - timeA;
      }
    }

    // 2. Highest ID / row index comes first (e.g., Episode 3 with ID 6 comes before Episode 1 with ID 4 and Teaser with ID 1)
    const idA = typeof a.id === "number" ? a.id : 0;
    const idB = typeof b.id === "number" ? b.id : 0;
    if (idA !== idB) {
      return idB - idA;
    }

    return 0;
  });
}

/**
 * Fetches and parses all drama items directly from the Google Sheet CSV.
 */
export async function fetchGoogleSheetDramas(): Promise<DramaItem[]> {
  try {
    const url = GOOGLE_SHEET_CSV_URL;
    const res = await fetch(url, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      console.warn(`[Google Sheet] Failed to fetch CSV from ${url}. HTTP status: ${res.status}`);
      return sortNewestFirst(FALLBACK_DRAMAS);
    }

    const text = await res.text();

    // Check if Google returned an HTML login/cookie consent page (meaning sheet is restricted)
    if (text.includes("<!DOCTYPE html") || text.includes("<html") || text.includes("Sign in - Google Accounts")) {
      console.warn(
        "[Google Sheet] Google Sheet returned HTML instead of CSV. Ensure Google Sheet sharing is set to 'Anyone with the link can view' (or Publish to Web as CSV). Using fallback dramas."
      );
      return sortNewestFirst(FALLBACK_DRAMAS);
    }

    const rows = parseCSV(text);
    if (rows.length === 0) {
      console.warn("[Google Sheet] No data rows parsed from Google Sheet CSV. Using fallback dramas.");
      return sortNewestFirst(FALLBACK_DRAMAS);
    }

    const dramasList = rows.map((r, index) => {
      const idNum = parseInt(r.id || "", 10);
      const metaDesc =
        r.metadescription ||
        r.meta_description ||
        r.metadesc ||
        r.seodescription ||
        r.seo_description ||
        r.description ||
        r.desc ||
        r.synopsis ||
        "";

      const explicitSeries = r.series || r.seriesname || r.dramaname || r.show || r.parentseries;
      const title = r.title || `Episode ${index + 1}`;
      const seriesName = explicitSeries ? explicitSeries.trim() : extractSeriesName(title);
      const seriesSlug = extractSeriesSlug(seriesName);

      return {
        id: !Number.isNaN(idNum) && idNum > 0 ? idNum : index + 1,
        title,
        slug: r.slug || (title ? title.toLowerCase().replace(/[^a-z0-9]+/g, "-") : `episode-${index + 1}`),
        seriesName,
        seriesSlug,
        category: r.category || "Pakistani Drama",
        youtubeUrl: r.youtubeurl || r.youtube || r.url || r.link || "",
        thumbnail: r.thumbnail || r.image || r.poster || "",
        description: r.description || r.desc || r.synopsis || "",
        metaDescription: metaDesc,
        meta_description: metaDesc,
        date: r.date || new Date().toISOString(),
      };
    });

    return sortNewestFirst(dramasList);
  } catch (error) {
    console.error("[Google Sheet] Error fetching or parsing Google Sheet CSV:", error);
    return sortNewestFirst(FALLBACK_DRAMAS);
  }
}

/**
 * Returns all drama posts mapped to WordPressPost format, sorted newest first.
 */
export async function getPosts(): Promise<WordPressPost[]> {
  const dramas = await fetchGoogleSheetDramas();
  return sortNewestFirst(dramas.map(mapDramaToPost));
}

export const getEpisodes = getPosts;

/**
 * Normalizes a category string or slug for strict, case-insensitive comparison.
 * Removes '-drama' suffix, ' drama' suffix, spaces, and special characters.
 * E.g., 'Pakistani Drama', 'pakistani-drama', 'Pakistani' all normalize to 'pakistani'.
 */
export function normalizeCategoryKey(cat: string): string {
  if (!cat) return "";
  return cat
    .toLowerCase()
    .trim()
    .replace(/-drama$/, "")
    .replace(/\s+drama$/, "")
    .replace(/[^a-z0-9]/g, "");
}

/**
 * Strictly filters dramas where the row's category matches the requested slug.
 * Does NOT fall back to general posts when there are 0 matches, ensuring categories never mix up.
 * Returns posts sorted newest first.
 */
export async function getCategoryPosts(categorySlug: string): Promise<WordPressPost[]> {
  const dramas = await fetchGoogleSheetDramas();
  const targetKey = normalizeCategoryKey(categorySlug);

  if (!targetKey) return [];

  const filtered = dramas.filter((d) => {
    const dramaKey = normalizeCategoryKey(d.category || "");
    return dramaKey === targetKey;
  });

  return sortNewestFirst(filtered.map(mapDramaToPost));
}

// Aliases for compatibility
export const getPostsByCategory = getCategoryPosts;
export const getCategoryEpisodes = getCategoryPosts;

/**
 * Fetches an individual drama post by ID or by slug.
 */
export async function getPostById(idOrSlug: string | number): Promise<WordPressPost | null> {
  const dramas = await fetchGoogleSheetDramas();
  const target = String(idOrSlug).trim().toLowerCase();

  const found = dramas.find((d) => {
    return String(d.id) === target || d.slug.toLowerCase() === target;
  });

  if (found) {
    return mapDramaToPost(found);
  }

  // Fallback to first drama if ID not matched
  return dramas.length > 0 ? mapDramaToPost(dramas[0]) : null;
}

export const getSinglePost = getPostById;
export const getSingleEpisode = getPostById;

/**
 * Returns unique categories found in the Google Sheet.
 */
export async function getCategories(): Promise<WordPressCategory[]> {
  const dramas = await fetchGoogleSheetDramas();
  const categoryMap = new Map<string, number>();

  dramas.forEach((d) => {
    const cat = d.category || "General";
    categoryMap.set(cat, (categoryMap.get(cat) || 0) + 1);
  });

  const categories: WordPressCategory[] = [];
  let idCounter = 1;

  categoryMap.forEach((count, name) => {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    categories.push({
      id: idCounter++,
      count,
      description: `${name} episodes`,
      link: `/category/${slug}`,
      name,
      slug,
      taxonomy: "category",
      parent: 0,
    });
  });

  return categories;
}

export async function getCategoryBySlug(slug: string): Promise<WordPressCategory | null> {
  const categories = await getCategories();
  const normalized = slug.toLowerCase().replace(/-drama$/, "");
  return (
    categories.find(
      (c) =>
        c.slug.toLowerCase() === slug.toLowerCase() ||
        c.slug.toLowerCase().includes(normalized) ||
        c.name.toLowerCase().includes(normalized),
    ) || null
  );
}

export interface DramaSeries {
  id?: number;
  title: string;
  slug: string;
  category: string;
  categorySlug: string;
  thumbnail: string;
  description: string;
  metaDescription?: string;
  meta_description?: string;
  episodeCount: number;
  episodes: WordPressPost[];
  seasons?: SeasonInfo[];
}

/**
 * Extracts a series title from an episode title string.
 * Examples:
 * "Atish — Episode 1" -> "Atish"
 * "Kurulus Osman — Episode 1" -> "Kurulus Osman"
 * "Anupamaa — Latest Episode" -> "Anupamaa"
 * "Tere Bin - Ep 5" -> "Tere Bin"
 * "Queen of Tears — Episode 1" -> "Queen of Tears"
 */
/**
 * Extracts a series title from an episode title or item title string.
 * Accurately cleans off:
 * - Subtitle tags after dashes, pipes, colons: Official Teaser, OST, Episode, Story, Plot, etc.
 * - Suffixes: Official OST, OST, Soundtrack, Title Song, Promo, Trailer, Clip, Episode \d*, Season \d*
 * - Common industry descriptors: Urdu Drama, Pakistani Drama, Drama Serial, Drama, Serial
 * - Broadcast networks: & SHAN TV, | Har Pal Geo, etc.
 *
 * Examples:
 * "Nakhuda Urdu Drama - Official Teaser 1, Story, Telepathy Plot & SHAN TV" -> "Nakhuda"
 * "Nakhuda Urdu Drama Official OST - Pakistani & Turkish Musical Fusion, Shan TV" -> "Nakhuda"
 * "Nakhuda Urdu Drama Episode 1 - Malik Danish Story, Telepathy & Shan TV" -> "Nakhuda"
 * "Atish — Episode 1" -> "Atish"
 * "Kurulus Osman — Episode 1" -> "Kurulus Osman"
 * "Anupamaa — Latest Episode" -> "Anupamaa"
 * "Queen of Tears — Episode 1" -> "Queen of Tears"
 * "Tere Bin - Official OST" -> "Tere Bin"
 */
export function extractSeriesName(rawTitle: string): string {
  if (!rawTitle) return "Drama";
  let clean = rawTitle.trim().replace(/<[^>]*>?/gm, "").replace(/&mdash;|&ndash;|&#8212;|&#8211;/g, "—");

  // 1. First, strip trailing channel names or network tags after & or |
  clean = clean.replace(
    /\s*(?:&|\|)\s*(?:shan\s+tv|har\s+pal\s+geo|geo\s+tv|ary\s+digital|hum\s+tv|green\s+tv|express\s+tv|bol\s+entertainment|zee\s+tv|star\s+plus|colors\s+tv|netflix|sony\s+liv|zee5).*$/i,
    ""
  );

  // 2. Remove subtitle clauses after dash/pipe/colon if they start with keywords
  const parts = clean.split(
    /\s*(?:—|–|-|\||:)\s*(?:official\s+)?(?:latest\s+)?(?:teaser|ost|soundtrack|title\s+song|song|promo|trailer|episode|ep\.?|season|part|story|plot|behind|pakistani|urdu|turkish|hindi|korean|\d)/i
  );
  if (parts.length > 1 && parts[0].trim().length > 0) {
    clean = parts[0].trim();
  }

  // 3. Remove inline keywords like 'Official OST', 'OST', 'Teaser 1', 'Episode 1'
  clean = clean.replace(/\s+(?:official\s+)?(?:ost|soundtrack|title\s+song|theme\s+song|music\s+video)\b.*$/i, "");
  clean = clean.replace(/\s+(?:official\s+)?(?:teaser|promo|trailer|clip|preview|first\s+look)(?:\s*\d+)?\b.*$/i, "");
  clean = clean.replace(/\s+(?:latest\s+)?(?:episode|ep\.?|part|season)(?:\s*\d+)?\b.*$/i, "");

  // 4. Strip generic industry tags like 'Urdu Drama', 'Pakistani Drama', 'Drama Serial', 'Drama', 'Serial'
  clean = clean.replace(/\s+(?:urdu|pakistani|turkish|hindi|korean|indian)?\s*(?:drama\s+serial|drama|serial)\b.*$/i, "");

  // 5. Strip any trailing punctuation (dashes, colons, pipes, commas)
  clean = clean.replace(/\s*(?:—|–|-|\||:|,)\s*$/, "").trim();

  return clean || "Drama";
}

export function extractSeriesSlug(rawTitle: string): string {
  const name = extractSeriesName(rawTitle);
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "drama"
  );
}

/**
 * Groups all posts into unique drama series.
 * Ensures all episodes within each series are strictly sorted newest first,
 * and the series themselves are ordered by the most recently updated series first.
 */
export async function getAllSeries(): Promise<DramaSeries[]> {
  const posts = await getPosts(); // Already sorted newest first
  const seriesMap = new Map<string, DramaSeries>();

  for (const post of posts) {
    const rawTitle = post.title?.rendered || "";
    const seriesTitle = post.seriesName || extractSeriesName(rawTitle);
    const seriesSlug = post.seriesSlug || extractSeriesSlug(seriesTitle);

    const catName = post.category || "General";
    const catSlug = catName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    const thumb =
      post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
      (post.youtubeUrl ? `https://img.youtube.com/vi/${extractYouTubeId(post.youtubeUrl)}/hqdefault.jpg` : "");
    const desc = post.excerpt?.rendered?.replace(/<[^>]*>?/gm, "") || "";
    const metaDesc = post.metaDescription || post.meta_description || desc || "";

    if (!seriesMap.has(seriesSlug)) {
      seriesMap.set(seriesSlug, {
        title: seriesTitle,
        slug: seriesSlug,
        category: catName,
        categorySlug: catSlug,
        thumbnail: thumb,
        description: desc,
        metaDescription: metaDesc,
        meta_description: metaDesc,
        episodeCount: 1,
        episodes: [post],
      });
    } else {
      const existing = seriesMap.get(seriesSlug)!;
      existing.episodeCount += 1;
      existing.episodes.push(post);
      if (!existing.thumbnail && thumb) {
        existing.thumbnail = thumb;
      }
      if (!existing.description && desc) {
        existing.description = desc;
      }
      if (!existing.metaDescription && metaDesc) {
        existing.metaDescription = metaDesc;
        existing.meta_description = metaDesc;
      }
    }
  }

  // Ensure every series has its episodes strictly sorted newest first
  return Array.from(seriesMap.values()).map((s) => ({
    ...s,
    episodes: sortNewestFirst(s.episodes),
  }));
}

/**
 * Returns drama series filtered by category slug.
 */
export async function getSeriesByCategory(categorySlug: string): Promise<DramaSeries[]> {
  const all = await getAllSeries();
  const targetKey = normalizeCategoryKey(categorySlug);
  if (!targetKey) return all;

  return all.filter((s) => {
    return normalizeCategoryKey(s.category) === targetKey || normalizeCategoryKey(s.categorySlug) === targetKey;
  });
}

/**
 * Fetches a single drama series by its slug.
 * Checks WordPress `drama_series` taxonomy first, then falls back to Google Sheet / fallback data.
 */
export async function getSeriesBySlug(seriesSlug: string): Promise<DramaSeries | null> {
  const target = seriesSlug.trim().toLowerCase();

  // 1. Try WordPress `drama_series` parent term first
  try {
    const terms = await fetchWordPressDramaSeriesTerms();
    if (terms.length > 0) {
      const parentTerm = terms.find(
        (t) => (!t.parent || t.parent === 0) && t.slug.toLowerCase() === target
      );
      if (parentTerm) {
        const wpPostsRes = await fetchFromWordPress<WordPressPost[]>(
          `posts?_embed&drama_series=${parentTerm.id}&per_page=12&page=1&orderby=date&order=desc`
        );
        const episodes = (wpPostsRes?.data || []).map(enrichWordPressPost);
        const total =
          parseInt(wpPostsRes?.headers.get("x-wp-total") || String(parentTerm.count || episodes.length), 10) ||
          episodes.length;
        const firstEp = episodes[0];
        const catName = firstEp?.category || "Drama";
        const catSlug = catName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
        const thumb =
          firstEp?._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
          (firstEp?.youtubeUrl ? `https://img.youtube.com/vi/${extractYouTubeId(firstEp.youtubeUrl)}/hqdefault.jpg` : "");

        const seasons = terms
          .filter((t) => t.parent === parentTerm.id)
          .map((child) => {
            const parsed = extractSeasonFromText(child.name) || extractSeasonFromText(child.slug);
            return {
              id: child.id,
              name: child.name,
              slug: parsed ? parsed.slug : child.slug,
              seasonNumber: parsed?.number,
              episodeCount: child.count || 0,
            };
          })
          .sort((a, b) => (a.seasonNumber || 0) - (b.seasonNumber || 0));

        return {
          id: parentTerm.id,
          title: parentTerm.name,
          slug: parentTerm.slug,
          category: catName,
          categorySlug: catSlug,
          thumbnail: thumb,
          description: parentTerm.description || "",
          metaDescription: parentTerm.description || "",
          meta_description: parentTerm.description || "",
          episodeCount: total,
          episodes,
          seasons,
        };
      }
    }
  } catch {
    // Fall through to Google Sheet / fallback data
  }

  const all = await getAllSeries();

  // 2. Direct match on series slug or formatted title
  let found = all.find(
    (s) => s.slug.toLowerCase() === target || s.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") === target
  );

  if (found) {
    const sorted = sortNewestFirst(found.episodes);
    return {
      ...found,
      episodes: sorted,
      seasons: found.seasons || extractSeasonsFromEpisodes(sorted),
    };
  }

  // 3. Fuzzy match or episode match (e.g., if user accessed via "nakhuda-urdu-drama-episode-1")
  found = all.find(
    (s) =>
      target.startsWith(s.slug) ||
      s.slug.startsWith(target) ||
      s.episodes.some((ep) => ep.slug.toLowerCase() === target)
  );

  if (found) {
    const sorted = sortNewestFirst(found.episodes);
    return {
      ...found,
      episodes: sorted,
      seasons: found.seasons || extractSeasonsFromEpisodes(sorted),
    };
  }

  return null;
}

export interface CategoryDropdownDrama {
  id?: number;
  title: string;
  slug: string;
  episodeCount: number;
  thumbnail: string;
  seasons: SeasonInfo[];
}

export interface CategoryDropdownItem {
  id?: number;
  name: string;
  slug: string;
  dramas: CategoryDropdownDrama[];
}

/**
 * Extracts season metadata from a title or term name (e.g., "Season 1", "S02").
 */
export function extractSeasonFromText(text: string): { label: string; number: number; slug: string } | null {
  if (!text) return null;
  const match =
    text.match(/\bseason\s*0*(\d+)\b/i) ||
    text.match(/\bs0*(\d+)(?:\b|e\d+)/i);
  if (!match) return null;
  const num = parseInt(match[1], 10);
  if (Number.isNaN(num) || num <= 0) return null;
  return {
    label: `Season ${num}`,
    number: num,
    slug: String(num),
  };
}

/**
 * Normalizes a season query/slug (e.g. "1", "season-1", "Season 1") into a comparable key.
 */
export function normalizeSeasonKey(season: string): string {
  if (!season) return "";
  const trimmed = season.trim().toLowerCase();
  const numMatch = trimmed.match(/^(?:season[-_\s]*)?0*(\d+)$/i);
  if (numMatch) return numMatch[1];
  return trimmed.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

/**
 * Safe WordPress REST API fetch with timeout so unreachable hosts fall back cleanly.
 */
async function fetchFromWordPress<T>(
  endpoint: string,
  timeoutMs = 3500
): Promise<{ data: T; headers: Headers } | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const url = `${WP_BASE_URL.replace(/\/+$/, "")}/wp-json/wp/v2/${endpoint.replace(/^\/+/, "")}`;
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
      ...(typeof window === "undefined" ? { next: { revalidate: 60 } } : {}),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as T;
    return { data, headers: res.headers };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Fetches all drama_series taxonomy terms (parent = Drama, child = Season) from WordPress.
 */
export async function fetchWordPressDramaSeriesTerms(): Promise<WordPressDramaSeriesTerm[]> {
  const res = await fetchFromWordPress<WordPressDramaSeriesTerm[]>("drama_series?per_page=100");
  return Array.isArray(res?.data) ? res.data : [];
}

/**
 * Fetches all categories from WordPress REST API.
 */
export async function fetchWordPressCategories(): Promise<WordPressCategory[]> {
  const res = await fetchFromWordPress<WordPressCategory[]>("categories?per_page=100");
  return Array.isArray(res?.data) ? res.data : [];
}

/**
 * Normalizes a WordPress post from wp-json/wp/v2/posts into DramaItem-compatible fields.
 */
function enrichWordPressPost(post: WordPressPost): WordPressPost {
  const terms = post._embedded?.["wp:term"]?.flat() || [];
  const catTerm = terms.find((t) => t.taxonomy === "category");
  const seriesTerms = terms.filter((t) => t.taxonomy === "drama_series");
  const parentSeries = seriesTerms.find((t) => !t.parent || t.parent === 0) || seriesTerms[0];

  let youtubeUrl = post.youtubeUrl || "";
  if (!youtubeUrl && post.content?.rendered) {
    const ytMatch = post.content.rendered.match(
      /(?:youtube\.com\/(?:embed\/|watch\?v=)|youtu\.be\/)([\w-]{11})/i
    );
    if (ytMatch) {
      youtubeUrl = `https://www.youtube.com/watch?v=${ytMatch[1]}`;
    }
  }

  return {
    ...post,
    category: post.category || catTerm?.name || "Drama",
    seriesName: post.seriesName || parentSeries?.name || extractSeriesName(post.title?.rendered || ""),
    seriesSlug: post.seriesSlug || parentSeries?.slug || extractSeriesSlug(post.title?.rendered || ""),
    youtubeUrl,
  };
}

/**
 * Fetches episodes in paginated batches (default 12 per page) using WordPress REST API
 * `per_page` & `page` parameters, with automatic fallback to Google Sheet / fallback data.
 */
export async function getEpisodesPaginated(options: {
  seriesSlug?: string;
  season?: string;
  categorySlug?: string;
  excludeId?: string | number;
  page?: number;
  perPage?: number;
}): Promise<PaginatedEpisodesResult> {
  const page = Math.max(1, options.page || 1);
  const perPage = Math.max(1, Math.min(50, options.perPage || 12));

  // 1. Try WordPress REST API first
  try {
    const queryParts = [
      "_embed",
      `per_page=${perPage}`,
      `page=${page}`,
      "orderby=date",
      "order=desc",
    ];

    let canQueryWp = true;
    let wpTermResolved = false;

    if (options.seriesSlug) {
      const terms = await fetchWordPressDramaSeriesTerms();
      if (terms.length > 0) {
        const targetSlug = options.seriesSlug.trim().toLowerCase();
        const parentTerm = terms.find(
          (t) => (!t.parent || t.parent === 0) && t.slug.toLowerCase() === targetSlug
        );

        if (parentTerm) {
          wpTermResolved = true;
          if (options.season) {
            const targetSeasonKey = normalizeSeasonKey(options.season);
            const childTerm = terms.find(
              (t) =>
                t.parent === parentTerm.id &&
                (normalizeSeasonKey(t.slug) === targetSeasonKey ||
                  normalizeSeasonKey(t.name) === targetSeasonKey ||
                  t.slug.toLowerCase() === options.season!.toLowerCase())
            );
            queryParts.push(`drama_series=${childTerm ? childTerm.id : parentTerm.id}`);
          } else {
            queryParts.push(`drama_series=${parentTerm.id}`);
          }
        } else {
          canQueryWp = false;
        }
      } else {
        canQueryWp = false;
      }
    }

    if (canQueryWp && options.categorySlug) {
      const cats = await fetchWordPressCategories();
      if (cats.length > 0) {
        const targetKey = normalizeCategoryKey(options.categorySlug);
        const cat = cats.find(
          (c) =>
            c.slug.toLowerCase() === options.categorySlug!.toLowerCase() ||
            normalizeCategoryKey(c.name) === targetKey
        );
        if (cat) {
          queryParts.push(`categories=${cat.id}`);
          wpTermResolved = true;
        }
      }
    }

    if (canQueryWp && options.excludeId !== undefined) {
      queryParts.push(`exclude=${encodeURIComponent(String(options.excludeId))}`);
    }

    // Only hit WP posts endpoint if WP is reachable (terms/cats resolved or no filter required)
    if (canQueryWp && (wpTermResolved || (!options.seriesSlug && !options.categorySlug))) {
      const wpRes = await fetchFromWordPress<WordPressPost[]>(`posts?${queryParts.join("&")}`);
      if (wpRes && Array.isArray(wpRes.data)) {
        const total = parseInt(wpRes.headers.get("x-wp-total") || String(wpRes.data.length), 10) || wpRes.data.length;
        const totalPages =
          parseInt(wpRes.headers.get("x-wp-totalpages") || "1", 10) ||
          Math.max(1, Math.ceil(total / perPage));
        const episodes = wpRes.data.map(enrichWordPressPost);
        return {
          episodes,
          total,
          totalPages,
          currentPage: page,
          hasMore: page < totalPages,
        };
      }
    }
  } catch {
    // Fall through to Google Sheet / fallback data
  }

  // 2. Fallback: filter and paginate local/Google Sheet series & posts
  let pool: WordPressPost[] = [];

  if (options.seriesSlug) {
    const series = await getSeriesBySlug(options.seriesSlug);
    pool = series ? series.episodes : [];
  } else if (options.categorySlug) {
    pool = await getCategoryPosts(options.categorySlug);
  } else {
    pool = await getPosts();
  }

  if (options.excludeId !== undefined) {
    const ex = String(options.excludeId);
    pool = pool.filter((p) => String(p.id) !== ex);
  }

  if (options.season) {
    const targetSeasonKey = normalizeSeasonKey(options.season);
    pool = pool.filter((ep) => {
      const terms = ep._embedded?.["wp:term"]?.flat() || [];
      const seasonTermMatch = terms.some(
        (t) =>
          t.taxonomy === "drama_series" &&
          t.parent &&
          t.parent > 0 &&
          (normalizeSeasonKey(t.slug) === targetSeasonKey ||
            normalizeSeasonKey(t.name) === targetSeasonKey)
      );
      if (seasonTermMatch) return true;

      const parsed = extractSeasonFromText(ep.title?.rendered || "");
      return parsed ? normalizeSeasonKey(parsed.slug) === targetSeasonKey : false;
    });
  }

  const total = pool.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const start = (page - 1) * perPage;
  const episodes = pool.slice(start, start + perPage);

  return {
    episodes,
    total,
    totalPages,
    currentPage: page,
    hasMore: page < totalPages,
  };
}

/**
 * Extracts SeasonInfo[] for a series from its episodes (used when WP taxonomy is unavailable).
 */
export function extractSeasonsFromEpisodes(episodes: WordPressPost[]): SeasonInfo[] {
  const seasonMap = new Map<number, SeasonInfo>();

  for (const ep of episodes) {
    const parsed = extractSeasonFromText(ep.title?.rendered || "");
    if (parsed) {
      const existing = seasonMap.get(parsed.number);
      if (existing) {
        existing.episodeCount += 1;
      } else {
        seasonMap.set(parsed.number, {
          name: parsed.label,
          slug: parsed.slug,
          seasonNumber: parsed.number,
          episodeCount: 1,
        });
      }
    }
  }

  return Array.from(seasonMap.values()).sort(
    (a, b) => (a.seasonNumber || 0) - (b.seasonNumber || 0)
  );
}

/**
 * Fetches seasons for a drama series slug from WordPress parent/child `drama_series` terms,
 * falling back to episode title parsing if WordPress is unreachable.
 */
export async function getSeasonsForSeries(
  seriesSlug: string,
  fallbackEpisodes: WordPressPost[] = []
): Promise<SeasonInfo[]> {
  const terms = await fetchWordPressDramaSeriesTerms();
  if (terms.length > 0) {
    const targetSlug = seriesSlug.trim().toLowerCase();
    const parentTerm = terms.find(
      (t) => (!t.parent || t.parent === 0) && t.slug.toLowerCase() === targetSlug
    );
    if (parentTerm) {
      const childTerms = terms
        .filter((t) => t.parent === parentTerm.id)
        .map((child) => {
          const parsed = extractSeasonFromText(child.name) || extractSeasonFromText(child.slug);
          return {
            id: child.id,
            name: child.name,
            slug: parsed ? parsed.slug : child.slug,
            seasonNumber: parsed?.number,
            episodeCount: child.count || 0,
          };
        })
        .sort((a, b) => {
          if (a.seasonNumber !== undefined && b.seasonNumber !== undefined) {
            return a.seasonNumber - b.seasonNumber;
          }
          return a.name.localeCompare(b.name, undefined, { numeric: true });
        });

      if (childTerms.length > 0) {
        return childTerms;
      }
    }
  }

  return extractSeasonsFromEpisodes(fallbackEpisodes);
}

/**
 * Returns grouped 3-tier data (Category -> Drama -> Seasons) for header dropdowns.
 * Reads WordPress `categories` + parent/child `drama_series` taxonomy when available,
 * and gracefully falls back to Google Sheet / fallback series data.
 */
export async function getCategoryDropdownData(): Promise<Record<string, CategoryDropdownItem>> {
  const knownCategories: Array<{ key: string; name: string; slug: string }> = [
    { key: "pakistani", name: "Pakistani Drama", slug: "pakistani-drama" },
    { key: "turkish", name: "Turkish Drama", slug: "turkish-drama" },
    { key: "indian", name: "Indian Drama", slug: "indian-drama" },
    { key: "korean", name: "Korean Drama", slug: "korean-drama" },
  ];

  // 1. Try WordPress REST API (categories + drama_series parent/child terms)
  try {
    const [wpCategories, wpSeriesTerms, wpPostsRes] = await Promise.all([
      fetchWordPressCategories(),
      fetchWordPressDramaSeriesTerms(),
      fetchFromWordPress<WordPressPost[]>("posts?_embed&per_page=100"),
    ]);

    if (wpCategories.length > 0 && wpSeriesTerms.length > 0) {
      const parentDramas = wpSeriesTerms.filter((t) => !t.parent || t.parent === 0);
      const childSeasonsByParent = new Map<number, SeasonInfo[]>();

      for (const term of wpSeriesTerms) {
        if (term.parent && term.parent > 0) {
          const parsed = extractSeasonFromText(term.name) || extractSeasonFromText(term.slug);
          const list = childSeasonsByParent.get(term.parent) || [];
          list.push({
            id: term.id,
            name: term.name,
            slug: parsed ? parsed.slug : term.slug,
            seasonNumber: parsed?.number,
            episodeCount: term.count || 0,
          });
          childSeasonsByParent.set(term.parent, list);
        }
      }

      // Map drama_series term ID -> category IDs & thumbnail from embedded posts
      const dramaToCatIds = new Map<number, Set<number>>();
      const dramaToThumb = new Map<number, string>();

      for (const post of wpPostsRes?.data || []) {
        const embeddedTerms = post._embedded?.["wp:term"]?.flat() || [];
        const postSeriesTerms = embeddedTerms.filter((t) => t.taxonomy === "drama_series");
        const postCatIds = post.categories || [];
        const thumb = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "";

        for (const st of postSeriesTerms) {
          const rootDramaId = st.parent && st.parent > 0 ? st.parent : st.id;
          if (!dramaToCatIds.has(rootDramaId)) {
            dramaToCatIds.set(rootDramaId, new Set());
          }
          for (const cid of postCatIds) {
            dramaToCatIds.get(rootDramaId)!.add(cid);
          }
          if (thumb && !dramaToThumb.has(rootDramaId)) {
            dramaToThumb.set(rootDramaId, thumb);
          }
        }
      }

      const result: Record<string, CategoryDropdownItem> = {};
      for (const cat of knownCategories) {
        const wpCat = wpCategories.find(
          (c) =>
            c.slug.toLowerCase() === cat.slug ||
            normalizeCategoryKey(c.name) === cat.key
        );

        const dramas: CategoryDropdownDrama[] = [];
        if (wpCat) {
          for (const dramaTerm of parentDramas) {
            const catIds = dramaToCatIds.get(dramaTerm.id);
            if (catIds && catIds.has(wpCat.id)) {
              const seasons = (childSeasonsByParent.get(dramaTerm.id) || []).sort((a, b) => {
                if (a.seasonNumber !== undefined && b.seasonNumber !== undefined) {
                  return a.seasonNumber - b.seasonNumber;
                }
                return a.name.localeCompare(b.name, undefined, { numeric: true });
              });

              dramas.push({
                id: dramaTerm.id,
                title: dramaTerm.name,
                slug: dramaTerm.slug,
                episodeCount: dramaTerm.count || 0,
                thumbnail: dramaToThumb.get(dramaTerm.id) || "",
                seasons,
              });
            }
          }
        }

        result[cat.slug] = {
          id: wpCat?.id,
          name: wpCat?.name || cat.name,
          slug: cat.slug,
          dramas,
        };
      }

      // If at least one drama was mapped from WordPress, return WP result
      if (Object.values(result).some((r) => r.dramas.length > 0)) {
        return result;
      }
    }
  } catch {
    // Fall through to Google Sheet / fallback series data
  }

  // 2. Fallback: Group from Google Sheet / FALLBACK_DRAMAS
  const seriesList = await getAllSeries();
  const result: Record<string, CategoryDropdownItem> = {};

  for (const cat of knownCategories) {
    const matching = seriesList.filter(
      (s) =>
        normalizeCategoryKey(s.category) === cat.key ||
        normalizeCategoryKey(s.categorySlug) === cat.key
    );

    result[cat.slug] = {
      name: cat.name,
      slug: cat.slug,
      dramas: matching.map((m) => ({
        title: m.title,
        slug: m.slug,
        episodeCount: m.episodeCount,
        thumbnail: m.thumbnail,
        seasons: m.seasons || extractSeasonsFromEpisodes(m.episodes),
      })),
    };
  }

  return result;
}

