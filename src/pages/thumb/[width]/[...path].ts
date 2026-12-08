import type { APIRoute } from "astro";

interface CloudflareRequestInit extends RequestInit {
  cf: {
    image: {
      width: number;
      fit: "scale-down";
      format?: "avif" | "webp";
    };
  };
}

export function parseAllowedWidth(width: string | undefined): number | null {
  return width && /^(400|1280)$/.test(width) ? Number(width) : null;
}

export function sanitizeImagePath(path: string | undefined): string | null {
  if (!path) return null;

  try {
    const decodedPath = decodeURIComponent(path);
    if (decodedPath.startsWith("/") || decodedPath.includes("//") || /[\\?#@\p{Cc}]/u.test(decodedPath) || !/\.(jpe?g|png|webp)$/i.test(decodedPath)) {
      return null;
    }

    const segments = decodedPath.split("/");
    if (segments.some((segment) => segment === "." || segment === "..")) return null;

    return segments.map((segment) => encodeURIComponent(segment)).join("/");
  } catch {
    return null;
  }
}

export const GET: APIRoute = async ({ params, request }) => {
  const width = parseAllowedWidth(params.width);
  const imagePath = sanitizeImagePath(params.path);
  const errorHeaders = { "Cache-Control": "no-store" };

  if (width === null) return new Response("Invalid width", { status: 400, headers: errorHeaders });
  if (imagePath === null) return new Response("Invalid image path", { status: 400, headers: errorHeaders });

  const acceptedFormats = (request.headers.get("Accept") ?? "")
    .toLowerCase()
    .split(",")
    .filter((entry) => !/;\s*q\s*=\s*0(?:\.0*)?\s*(?:;|$)/.test(entry))
    .map((entry) => entry.split(";", 1)[0].trim());
  const options: CloudflareRequestInit = {
    cf: { image: { width, fit: "scale-down" } },
    signal: AbortSignal.timeout(10000),
  };

  // Cloudflare's fetch interface delegates automatic format negotiation to the Worker.
  if (acceptedFormats.includes("image/avif")) {
    options.cf.image.format = "avif";
  } else if (acceptedFormats.includes("image/webp")) {
    options.cf.image.format = "webp";
  }

  try {
    const response = await fetch(`https://cdn.casungo.top/${imagePath}`, options);
    if (!response.ok) {
      if (response.status === 404) return new Response("Image not found", { status: 404, headers: errorHeaders });
      return new Response("Image unavailable", { status: 502, headers: errorHeaders });
    }

    return new Response(response.body, {
      status: response.status,
      headers: {
        "Content-Type": response.headers.get("Content-Type") ?? "application/octet-stream",
        "Cache-Control": "public, max-age=31536000, immutable",
        Vary: "Accept",
      },
    });
  } catch (error) {
    console.error("Image proxy error:", error);
    return new Response("Image unavailable", { status: 502, headers: errorHeaders });
  }
};
