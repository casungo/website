import { readFile, readdir } from "node:fs/promises";

const galleryDirectory = "src/galleries";
const dimensions = JSON.parse(await readFile(`${galleryDirectory}/image-dimensions.json`, "utf8"));
const galleryFiles = (await readdir(galleryDirectory)).filter((file) => file.endsWith(".md"));
let imageCount = 0;

for (const file of galleryFiles) {
  const [, frontmatter] = (await readFile(`${galleryDirectory}/${file}`, "utf8")).split(/^---[ \t]*\r?$/m);
  const images = frontmatter?.match(/^images:[ \t]*\r?\n((?:[ \t]+[^\r\n]*\r?\n)*)/m)?.[1];
  if (!images?.trim()) {
    console.error(`${file}: expected an images list in the frontmatter.`);
    process.exitCode = 1;
    continue;
  }

  for (const entry of images.split(/\r?\n/).filter((line) => line.trim())) {
    const path = entry.match(/^[ \t]+- "(.+)"[ \t]*$/)?.[1];
    if (!path) {
      console.error(`${file}: invalid images entry: ${entry.trim()}`);
      process.exitCode = 1;
      continue;
    }

    const { width, height } = Object.hasOwn(dimensions, path) ? (dimensions[path] ?? {}) : {};
    if (!Number.isFinite(width) || width <= 0 || !Number.isFinite(height) || height <= 0) {
      console.error(`${file}: missing or invalid dimensions for "${path}".`);
      process.exitCode = 1;
    }
    imageCount++;
  }
}

if (!process.exitCode) console.log(`Verified dimensions for ${imageCount} image entries across ${galleryFiles.length} galleries.`);
