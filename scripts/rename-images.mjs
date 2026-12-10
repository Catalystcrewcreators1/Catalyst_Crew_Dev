import fs from "node:fs";
import path from "node:path";

const SOURCE_DIR = path.resolve(process.cwd(), "catalyst-hack-images");
const DEST_DIR = path.resolve(process.cwd(), "public/images/catalyst-hack-2026");
const ORIGINALS_DIR = path.join(DEST_DIR, "originals");

const MAPPING = [
  { original: "Neon Code Laptop Over Voxel Valley", slug: "hero-main" },
  { original: "India's Neon Voxel Network Map", slug: "india-network" },
  { original: "Neon Voxel Future Icons", slug: "ten-tracks-grid" },
  { original: "Voxel Hackathon Idea Lab", slug: "r1-idea-spark" },
  { original: "Neon Voxel Hackathon Brainstorm", slug: "r1-team-planning" },
  { original: "Voxel Student's Neon Roadmap to Success", slug: "r1-seven-slides-path" },
  { original: "Neon Voxel Hourglass Upload Launch", slug: "r1-deadline-hourglass" },
  { original: "Neon Night Voxel Video Call", slug: "r2-mentor-call-full" },
  { original: "Neon Hackathon Mentor Q&A", slug: "r2-mentor-panel" },
  { original: "Cozy Roommates Awaiting Host", slug: "r2-waiting-room" },
  { original: "Neon Cyber Conference Presentation UI", slug: "r2-pitch-screenshare" },
  { original: "Neon Partner Meeting on Laptop", slug: "sponsors-meeting-full" },
  { original: "Neon Voxel Handshake of Collaboration", slug: "sponsors-handshake" },
  { original: "Neon Cyan Tech Frame Banner", slug: "supported-by-strip" },
  { original: "Neon Hackathon Countdown Crew", slug: "r3-sprint-10hr" },
  { original: "Neon Team Workshop Dashboard", slug: "r3-war-room-call" },
  { original: "Neon Demo Pitch_ 9_10", slug: "r3-demo-judges" },
  { original: "Neon Voxel Task Checklist", slug: "r3-submission-checklist" },
  { original: "Neon Remote Presentation Studio", slug: "part-presenting" },
  { original: "Neon Late-Night Presentation Workspace", slug: "part-making-ppt" },
  { original: "Neon Team Formation Celebration", slug: "part-find-teammate" },
  { original: "Neon Cyberpunk Team Video Call", slug: "part-four-cities-call" },
  { original: "Neon Mentorship and Bright Ideas", slug: "part-mentor-feedback" },
  { original: "Neon Voxel Champions Ceremony", slug: "results-podium" },
  { original: "Celebratory Virtual Team Victory Grid", slug: "results-celebration-call" },
  { original: "Neon Voxel Circuit Grid", slug: "bg-pattern-tile" },
  { original: "Neon Pixel Mountain River Divider", slug: "bg-divider-skyline" },
  { original: "Neon Voxel Journey to the Stars", slug: "timeline-vertical" },
];

const normalizeName = (str) =>
  str
    .replace(/[\u2018\u2019]/g, "'")
    .trim()
    .toLowerCase();

function main() {
  if (!fs.existsSync(SOURCE_DIR)) {
    console.warn(`[rename-images] Source folder not found: ${SOURCE_DIR}`);
    process.exit(0);
  }

  fs.mkdirSync(DEST_DIR, { recursive: true });
  fs.mkdirSync(ORIGINALS_DIR, { recursive: true });

  const files = fs.readdirSync(SOURCE_DIR).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));
  const byBase = new Map();
  for (const file of files) {
    const ext = path.extname(file);
    const base = path.basename(file, ext);
    byBase.set(normalizeName(base), file);
  }

  let copied = 0;
  let missing = 0;

  for (const entry of MAPPING) {
    const matched = byBase.get(normalizeName(entry.original));
    if (!matched) {
      console.warn(`[rename-images] MISSING: "${entry.original}.*" -> ${entry.slug}`);
      missing++;
      continue;
    }

    const srcPath = path.join(SOURCE_DIR, matched);
    const ext = path.extname(matched).toLowerCase();
    const origDest = path.join(ORIGINALS_DIR, matched);
    const slugDest = path.join(DEST_DIR, `${entry.slug}${ext}`);

    fs.copyFileSync(srcPath, origDest);
    fs.copyFileSync(srcPath, slugDest);
    console.log(`[rename-images] OK: "${matched}" -> ${entry.slug}${ext}`);
    copied++;
  }

  console.log(`[rename-images] Done. Copied: ${copied}, Missing: ${missing}`);
}

main();

