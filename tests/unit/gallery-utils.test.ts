import { execFileSync } from "node:child_process";
import { getCdnUrl, getCdnUrls, getThumbUrl } from "@lib/cdn-utils";
import { formatGalleryDate, isInstagramUsername, splitInstagramUsernames } from "@lib/gallery-utils";
import { describe, expect, it } from "vitest";

describe("Instagram usernames", () => {
  it("splits mentions from surrounding gallery credit text", () => {
    expect(splitInstagramUsernames("Foto di @miudi_official.ph, editing di @Studio_2!")).toEqual(["Foto di ", "@miudi_official.ph", ", editing di ", "@Studio_2", "!"]);
  });

  it("keeps a plain gallery credit intact and drops empty tokens", () => {
    expect(splitInstagramUsernames("Foto di Alessandro")).toEqual(["Foto di Alessandro"]);
    expect(splitInstagramUsernames("@studio")).toEqual(["@studio"]);
    expect(splitInstagramUsernames("")).toEqual([]);
  });

  it.each([
    ["@miudi_official.ph", true],
    ["@Studio_2", true],
    ["studio", false],
    ["@", false],
    [" @studio", false],
    ["@studio-team", false],
    ["@studio team", false],
  ])("recognizes %j as a username: %j", (text, expected) => {
    expect(isInstagramUsername(text)).toBe(expected);
  });
});

describe("formatGalleryDate", () => {
  const date = new Date(2025, 3, 26, 12);

  it("defaults to a long Italian date", () => {
    expect(formatGalleryDate(date)).toBe("sabato 26 aprile 2025");
  });

  it("formats timestamps in the requested locale", () => {
    expect(formatGalleryDate(date.getTime(), "en-US")).toBe("Saturday, April 26, 2025");
  });
});

describe("gallery image URLs", () => {
  const path = "//Festa pazza matta/Foto 1.jpg";
  const image = { src: path, width: 5472, height: 3648, format: "jpg" } as const;
  const cdnUrl = "https://cdn.casungo.top/Festa%20pazza%20matta/Foto%201.jpg";

  it("strips leading slashes and encodes each segment in getCdnUrl", () => {
    expect(getCdnUrl(path)).toBe(cdnUrl);
    expect(getCdnUrl(image)).toBe(cdnUrl);
  });

  it("maps gallery paths to CDN URLs in order", () => {
    expect(getCdnUrls([path, "/caffè/foto.png"])).toEqual([cdnUrl, "https://cdn.casungo.top/caff%C3%A8/foto.png"]);
    expect(getCdnUrls([])).toEqual([]);
  });

  it("includes the requested width and encoded image path in the thumbnail URL", () => {
    expect(getThumbUrl(path, 400)).toBe("/thumb/400/Festa%20pazza%20matta/Foto%201.jpg?v=2");
    expect(getThumbUrl(image, 1280)).toBe("/thumb/1280/Festa%20pazza%20matta/Foto%201.jpg?v=2");
  });
});

it("verifies positive numeric dimensions for every gallery image offline", () => {
  const result = execFileSync(process.execPath, ["scripts/verify-galleries.mjs"], {
    cwd: new URL("../../", import.meta.url),
    encoding: "utf8",
  });

  expect(result).toMatch(/^Verified dimensions for [1-9]\d* image entries across [1-9]\d* galleries\./);
});
