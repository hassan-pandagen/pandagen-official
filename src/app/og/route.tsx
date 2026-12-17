import { ImageResponse } from "next/og";
import { ogContentForPath } from "@/lib/seo/og";
import { OgArtwork, loadOgImages } from "./art";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const requestedPath = requestUrl.searchParams.get("path") || "/";
  const content = ogContentForPath(requestedPath.slice(0, 220));
  const images = await loadOgImages(content.path);
  return new ImageResponse(<OgArtwork content={content} {...images} />, {
    width: 1200,
    height: 630,
    headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800" },
  });
}
