import { createContext } from "astro/middleware";
import { GET, parseAllowedWidth, sanitizeImagePath } from "@pages/thumb/[width]/[...path]";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

describe("parseAllowedWidth", () => {
  it.each([
    ["400", 400],
    ["1280", 1280],
    ["400abc", null],
    ["800", null],
    ["", null],
    [undefined, null],
  ])("parses %j as %j", (width, expected) => {
    expect(parseAllowedWidth(width)).toBe(expected);
  });
});

describe("sanitizeImagePath", () => {
  it.each([
    ["gallery/photo.jpg", "gallery/photo.jpg"],
    ["my gallery/photo 1.JPEG", "my%20gallery/photo%201.JPEG"],
    ["caff%C3%A8/photo%20one.png", "caff%C3%A8/photo%20one.png"],
    ["gallery/photo.webp", "gallery/photo.webp"],
  ])("normalizes %s to %s", (path, expected) => {
    expect(sanitizeImagePath(path)).toBe(expected);
  });

  it.each([
    "../photo.jpg",
    "gallery/./photo.jpg",
    "gallery/%2e%2e/photo.jpg",
    "gallery\\photo.jpg",
    "gallery//photo.jpg",
    "gallery/photo?.jpg",
    "gallery/photo#.jpg",
    "gallery/photo@.jpg",
    "/gallery/photo.jpg",
    "%2Fgallery/photo.jpg",
    "gallery/photo%ZZ.jpg",
    "gallery/photo.txt",
    "gallery/photo.svg",
    "",
    undefined,
  ])("rejects %j", (path) => {
    expect(sanitizeImagePath(path)).toBeNull();
  });
});

describe("thumbnail GET", () => {
  const fetchImage = vi.fn<typeof fetch>();

  function getThumbnail(width: string, path: string, accept?: string) {
    const request = new Request("https://casungo.top/thumb/", { headers: accept ? { Accept: accept } : undefined });
    return GET(createContext({ params: { width, path }, request, defaultLocale: "it" }));
  }

  beforeEach(() => {
    fetchImage.mockReset();
    vi.stubGlobal("fetch", fetchImage);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each([
    ["400abc", "gallery/photo.jpg", "Invalid width"],
    ["400", "gallery/photo.svg", "Invalid image path"],
  ])("returns an uncached 400 for width %j and path %j", async (width, path, message) => {
    const response = await getThumbnail(width, path);

    expect(response.status).toBe(400);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    expect(await response.text()).toBe(message);
    expect(fetchImage).not.toHaveBeenCalled();
  });

  it("streams a successful image with immutable caching and Vary: Accept", async () => {
    const imageBytes = new Uint8Array([0xff, 0xd8, 0xff, 0xd9]);
    fetchImage.mockResolvedValueOnce(new Response(imageBytes, { headers: { "Content-Type": "image/jpeg" } }));

    const response = await getThumbnail("1280", "my gallery/photo.jpg");

    expect(fetchImage).toHaveBeenCalledExactlyOnceWith("https://cdn.casungo.top/my%20gallery/photo.jpg", expect.objectContaining({ cf: { image: { width: 1280, fit: "scale-down" } } }));
    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toBe("public, max-age=31536000, immutable");
    expect(response.headers.get("Content-Type")).toBe("image/jpeg");
    expect(response.headers.get("Vary")).toBe("Accept");
    expect(new Uint8Array(await response.arrayBuffer())).toEqual(imageBytes);
  });

  it.each([
    [404, 404],
    [500, 502],
  ])("returns %i upstream as an uncached %i", async (upstreamStatus, status) => {
    fetchImage.mockResolvedValueOnce(new Response(null, { status: upstreamStatus, headers: { "Cache-Control": "public, max-age=31536000, immutable" } }));

    const response = await getThumbnail("400", "gallery/photo.jpg");

    expect(response.status).toBe(status);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
  });

  it.each([
    ["image/webp,image/avif,image/jpeg", "avif"],
    ["image/webp,image/jpeg", "webp"],
    ["IMAGE/AVIF; q=0.0,image/webp,image/jpeg", "webp"],
    ["image/jpeg", undefined],
    ["image/webp;q=0,image/jpeg", undefined],
    [undefined, undefined],
  ])("requests the appropriate transform for Accept %j", async (accept, format) => {
    fetchImage.mockResolvedValueOnce(new Response(null));

    await getThumbnail("400", "gallery/photo.jpg", accept);

    const image = { width: 400, fit: "scale-down", ...(format ? { format } : {}) };
    expect(fetchImage).toHaveBeenCalledExactlyOnceWith("https://cdn.casungo.top/gallery/photo.jpg", expect.objectContaining({ cf: { image } }));
  });
});
