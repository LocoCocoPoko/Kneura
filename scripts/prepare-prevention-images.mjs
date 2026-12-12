import { readFile, rename, rm, mkdir } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import path from "node:path";

const runFile = promisify(execFile);
const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const directory = path.join(projectRoot, "public/images/prevention");
const manifest = JSON.parse(await readFile(path.join(projectRoot, "scripts/prevention-photo-sources.json"), "utf8"));
const expectedFiles = ["warmup.jpg", "strength.jpg", "balance.jpg", "football.jpg", "recovery-pacing.jpg"];

function isJpeg(bytes) {
  return bytes.length > 1024 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
}

if (manifest.length !== expectedFiles.length || expectedFiles.some((name) => !manifest.some((photo) => photo.file === name))) {
  throw new Error("Prevention photo manifest must contain exactly the five required JPEGs.");
}

await mkdir(directory, { recursive: true });
await Promise.all(manifest.map(async (photo) => {
  if (!expectedFiles.includes(photo.file)) throw new Error("Unexpected Prevention image filename.");
  const destination = path.join(directory, photo.file);
  try {
    const existing = await readFile(destination);
    if (!isJpeg(existing)) throw new Error(`${photo.file} is not a valid bundled JPEG.`);
    console.log(`[prevention] ${photo.file}: using bundled local image`);
    return;
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }

  const source = new URL(photo.downloadUrl);
  if (source.protocol !== "https:" || !["upload.wikimedia.org", "images.unsplash.com"].includes(source.hostname)) {
    throw new Error(`Unsupported download host for ${photo.file}.`);
  }
  const temporary = `${destination}.download`;
  try {
    console.log(`[prevention] ${photo.file}: restoring missing image with curl`);
    await runFile("curl", ["--fail", "--location", "--silent", "--show-error", "--retry", "2", "--max-time", "45", source.href, "--output", temporary]);
    const downloaded = await readFile(temporary);
    if (!isJpeg(downloaded)) throw new Error(`Download for ${photo.file} is not a JPEG.`);
    await rename(temporary, destination);
  } finally {
    await rm(temporary, { force: true });
  }
}));
console.log("[prevention] All five local photos are ready for static export.");
