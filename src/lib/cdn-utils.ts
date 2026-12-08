interface AstroImage {
  src: string;
  width: number;
  height: number;
  format: "png" | "jpg" | "jpeg" | "tiff" | "webp" | "gif" | "svg" | "avif";
}

function encodeImagePath(localPath: string | AstroImage): string {
  const path = typeof localPath === "string" ? localPath : localPath.src || "";
  return path.replace(/^\/+/, "").split("/").map(encodeURIComponent).join("/");
}

export function getCdnUrl(localPath: string | AstroImage): string {
  return `https://cdn.casungo.top/${encodeImagePath(localPath)}`;
}

export function getCdnUrls(localPaths: string[]): string[] {
  return localPaths.map(getCdnUrl);
}

export function getThumbUrl(localPath: string | AstroImage, width: number): string {
  return `/thumb/${width}/${encodeImagePath(localPath)}?v=2`;
}
