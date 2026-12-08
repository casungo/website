import type { APIRoute } from "astro";
import { getLiveEntry } from "astro:content";

export const prerender = false;

export const GET: APIRoute = async ({ url }) => {
  const edgeCache = typeof caches === "undefined" ? undefined : (caches as CacheStorage & { default?: Cache }).default;
  const cacheKey = url.origin + url.pathname;

  if (edgeCache) {
    try {
      const cachedResponse = await edgeCache.match(cacheKey);
      if (cachedResponse?.status === 200) return cachedResponse;
    } catch (error) {
      console.error("Spotify cache lookup failed:", error);
    }
  }

  let response: Response;
  try {
    const { entry, error, cacheHint } = await getLiveEntry("spotify", "now-playing");
    if (error) throw error;
    if (!entry) throw new Error("No entry returned from the Spotify live collection");

    const headers = new Headers({
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=15, s-maxage=30, stale-while-revalidate=10",
    });
    if (cacheHint?.lastModified) {
      headers.set("Last-Modified", cacheHint.lastModified.toUTCString());
    }
    response = new Response(JSON.stringify(entry.data), { headers });
  } catch (error) {
    console.error("Spotify now playing failed:", error);
    return new Response(JSON.stringify({ error: "Spotify is temporarily unavailable", IsUserListeningToSomething: false }), {
      status: 500,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
  }

  if (edgeCache) {
    try {
      await edgeCache.put(cacheKey, response.clone());
    } catch (error) {
      console.error("Spotify cache write failed:", error);
    }
  }

  return response;
};
