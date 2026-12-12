import { readFile, writeFile, rename, rm, mkdir } from "node:fs/promises";
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import path from "node:path";

const runFile = promisify(execFile);
const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const directory = path.join(projectRoot, "public/images/injuries");
const manifest = JSON.parse(await readFile(path.join(projectRoot, "src/data/injury-images.json"), "utf8"));
const expectedFiles = ["patellar-dislocation.png", "acl-injury.png", "meniscus-tear.png"];
const images = Object.values(manifest);
const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

if (images.length !== expectedFiles.length || expectedFiles.some((file) => !images.some((image) => image.file === file))) {
  throw new Error("Injury image manifest must contain exactly the three required PNGs.");
}

function validate(bytes, image) {
  if (bytes.length < 1024 || !bytes.subarray(0, 8).equals(pngSignature)
    || bytes.readUInt32BE(16) !== image.width || bytes.readUInt32BE(20) !== image.height
    || createHash("sha256").update(bytes).digest("hex") !== image.sha256) {
    throw new Error(`${image.file} does not match the verified original Commons PNG.`);
  }
}

await mkdir(directory, { recursive: true });
await Promise.all(images.map(async (image) => {
  const source = new URL(image.downloadUrl);
  if (!expectedFiles.includes(image.file) || source.protocol !== "https:" || source.hostname !== "upload.wikimedia.org") {
    throw new Error("Unsupported injury image filename or download host.");
  }
  const destination = path.join(directory, image.file);
  try {
    validate(await readFile(destination), image);
    console.log(`[injuries] ${image.file}: using verified bundled local image`);
    return;
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }

  const temporary = `${destination}.download`;
  try {
    console.log(`[injuries] ${image.file}: restoring missing original with curl`);
    await runFile("curl", ["--fail", "--location", "--silent", "--show-error", "--retry", "2", "--max-time", "45", source.href, "--output", temporary]);
    validate(await readFile(temporary), image);
    await rename(temporary, destination);
  } finally {
    await rm(temporary, { force: true });
  }
}));

const credits = images.map((image) => [
  image.file,
  `Title: ${image.title}`,
  `Creator: ${image.creator}`,
  `Source: Wikimedia Commons — ${image.sourceUrl}`,
  `License/status: ${image.license} — ${image.licenseUrl}`,
  `Changes: ${image.changes}. Display scaled to fit; no crop or edits.`,
  `Original: ${image.downloadUrl}`,
  `SHA-256: ${image.sha256}`,
].join("\n")).join("\n\n");
await writeFile(path.join(directory, "SOURCES.txt"), `KNEURA injury illustration attribution\n\n${credits}\n`);
console.log("[injuries] All three local medical illustrations and credits are ready for static export.");
