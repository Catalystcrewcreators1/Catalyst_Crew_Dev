import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const IMAGE_DIR = path.resolve(process.cwd(), "public/images/catalyst-hack-2026");
const PUBLIC_MANIFEST = path.join(IMAGE_DIR, "images.manifest.json");
const DATA_MANIFEST = path.resolve(process.cwd(), "src/data/catalyst-hack-images.json");

const WIDTHS = [640, 960, 1280, 1920];
const SLUGS = [
  "hero-main",
  "india-network",
  "ten-tracks-grid",
  "r1-idea-spark",
  "r1-team-planning",
  "r1-seven-slides-path",
  "r1-deadline-hourglass",
  "r2-mentor-call-full",
  "r2-mentor-panel",
  "r2-waiting-room",
  "r2-pitch-screenshare",
  "sponsors-meeting-full",
  "sponsors-handshake",
  "supported-by-strip",
  "r3-sprint-10hr",
  "r3-war-room-call",
  "r3-demo-judges",
  "r3-submission-checklist",
  "part-presenting",
  "part-making-ppt",
  "part-find-teammate",
  "part-four-cities-call",
  "part-mentor-feedback",
  "results-podium",
  "results-celebration-call",
  "bg-pattern-tile",
  "bg-divider-skyline",
  "timeline-vertical",
];

function findSourceFile(slug) {
  for (const ext of [".png", ".jpg", ".jpeg", ".webp"]) {
    const candidate = path.join(IMAGE_DIR, `${slug}${ext}`);
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

async function optimizeAll() {
  fs.mkdirSync(IMAGE_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(DATA_MANIFEST), { recursive: true });

  const manifest = {};

  for (const slug of SLUGS) {
    const srcPath = findSourceFile(slug);
    if (!srcPath) {
      console.warn(`[optimize-images] Skipping missing slug: ${slug}`);
      continue;
    }

    try {
      const image = sharp(srcPath);
      const meta = await image.metadata();
      const width = meta.width || 1280;
      const height = meta.height || 720;
      const ratio = Number((width / height).toFixed(4));

      // Tiny blur placeholder (24px wide)
      const blurBuffer = await sharp(srcPath)
        .resize({ width: 24 })
        .webp({ quality: 45 })
        .toBuffer();
      const blur = `data:image/webp;base64,${blurBuffer.toString("base64")}`;

      for (const targetWidth of WIDTHS) {
        const webpOut = path.join(IMAGE_DIR, `${slug}-${targetWidth}.webp`);
        const avifOut = path.join(IMAGE_DIR, `${slug}-${targetWidth}.avif`);

        await sharp(srcPath)
          .resize({ width: targetWidth, withoutEnlargement: false })
          .webp({ quality: 78 })
          .toFile(webpOut);

        await sharp(srcPath)
          .resize({ width: targetWidth, withoutEnlargement: false })
          .avif({ quality: 55 })
          .toFile(avifOut);
      }

      manifest[slug] = {
        name: slug,
        width,
        height,
        ratio,
        blur,
        ext: path.extname(srcPath).toLowerCase(),
      };

      console.log(`[optimize-images] Processed ${slug} (${width}x${height})`);
    } catch (err) {
      console.warn(`[optimize-images] Error processing ${slug}:`, err.message);
    }
  }

  const json = JSON.stringify(manifest, null, 2);
  fs.writeFileSync(PUBLIC_MANIFEST, json, "utf8");
  fs.writeFileSync(DATA_MANIFEST, json, "utf8");
  console.log(`[optimize-images] Wrote manifest (${Object.keys(manifest).length} images)`);
}

optimizeAll();

