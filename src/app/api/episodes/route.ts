import { NextRequest, NextResponse } from "next/server";
import { getEpisodesPaginated } from "../../../lib/wordpress";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const seriesSlug = searchParams.get("seriesSlug") || undefined;
    const season = searchParams.get("season") || undefined;
    const categorySlug = searchParams.get("categorySlug") || undefined;
    const excludeId = searchParams.get("excludeId") || undefined;
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10) || 1);
    const perPage = Math.max(
      1,
      Math.min(50, parseInt(searchParams.get("perPage") || "12", 10) || 12)
    );

    const result = await getEpisodesPaginated({
      seriesSlug,
      season,
      categorySlug,
      excludeId,
      page,
      perPage,
    });

    return NextResponse.json(result, {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
      },
    });
  } catch (error) {
    console.error("[API /api/episodes] Error fetching paginated episodes:", error);
    return NextResponse.json(
      {
        episodes: [],
        total: 0,
        totalPages: 1,
        currentPage: 1,
        hasMore: false,
      },
      { status: 500 }
    );
  }
}
