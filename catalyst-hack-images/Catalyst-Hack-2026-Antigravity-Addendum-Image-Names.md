# Addendum: Actual Image Filenames (overrides Section 2 of the Implementation Brief)

**Read order for the agent:** first `Catalyst-Hack-2026-Antigravity-Implementation-Brief.md`, then this addendum. Where they disagree, **this addendum wins**.

The owner has already generated the images and placed them in the project folder with their **original generator-assigned names** (spaces, capitals, `&`, an apostrophe, an underscore). The base names below are what you will find on disk. The file extension is unknown (png, jpg or webp), so always match with a glob, for example `Neon Demo Pitch_ 9_10.*`.

---

## 1. Step Zero: Rename Safely

Filenames with spaces, `&` and `'` break URLs and CDNs. Do this first:

1. Find the folder that contains these images (search the repo for `Neon Code Laptop Over Voxel Valley.*`). Do not guess a folder; report which one you used.
2. Copy the originals to `originals/` inside `public/images/catalyst-hack-2026/` (keep untouched).
3. Create web-safe copies named exactly by the **Slug** column below (lowercase kebab-case), using a small Node script `scripts/rename-images.mjs` that reads the mapping table and logs any missing file instead of failing.
4. All code references the **slug**, never the original name.
5. Then run the optimisation step from Brief Section 7 on the slugs.

## 2. Mapping Table (original name → slug → role)

The "Match" column is the confidence of my name-based guess. **I could only see the filenames, not the pictures.** So before wiring each image, open it and check that its content fits the role. If it does not, reassign by content and list every change in your final report.

| Original name on disk | Slug | Role (Brief ref) | Match |
|---|---|---|---|
| `Neon Code Laptop Over Voxel Valley` | `hero-main` | Hero background (1.1) | High |
| `India's Neon Voxel Network Map` | `india-network` | Reach and stats backdrop (1.2) | High |
| `Neon Voxel Future Icons` | `ten-tracks-grid` | Tracks header (1.3) | High |
| `Voxel Hackathon Idea Lab` | `r1-idea-spark` | Round 1 floating card (2.1) | Medium |
| `Neon Voxel Hackathon Brainstorm` | `r1-team-planning` | Round 1 floating card (2.2) | High |
| `Voxel Student's Neon Roadmap to Success` | `r1-seven-slides-path` | Round 1 main (2.3) | Medium |
| `Neon Voxel Hourglass Upload Launch` | `r1-deadline-hourglass` | Round 1 deadline card (2.4) | High |
| `Neon Night Voxel Video Call` | `r2-mentor-call-full` | Round 2 main, laptop frame (3.1) | Medium |
| `Neon Hackathon Mentor Q&A` | `r2-mentor-panel` | Round 2 floating card (3.2) | High |
| `Cozy Roommates Awaiting Host` | `r2-waiting-room` | Round 2 floating card (3.3) | High |
| `Neon Cyber Conference Presentation UI` | `r2-pitch-screenshare` | Round 2 floating card (3.4) | High |
| `Neon Partner Meeting on Laptop` | `sponsors-meeting-full` | Sponsors, laptop frame (4.1) | High |
| `Neon Voxel Handshake of Collaboration` | `sponsors-handshake` | Partner CTA (4.2) | High |
| `Neon Cyan Tech Frame Banner` | `supported-by-strip` | Behind Supported By logos (4.3) | Medium |
| `Neon Hackathon Countdown Crew` | `r3-sprint-10hr` | Round 3 main, full-bleed (5.1) | High |
| `Neon Team Workshop Dashboard` | `r3-war-room-call` | Round 3 floating, laptop frame (5.2) | Medium |
| `Neon Demo Pitch_ 9_10` | `r3-demo-judges` | Round 3 floating, laptop frame (5.3) | High |
| `Neon Voxel Task Checklist` | `r3-submission-checklist` | Round 3 deliverables card (5.4) | High |
| `Neon Remote Presentation Studio` | `part-presenting` | Participant journey (6.1) | High |
| `Neon Late-Night Presentation Workspace` | `part-making-ppt` | Participant journey (6.2) | High |
| `Neon Team Formation Celebration` | `part-find-teammate` | "No team? No problem" CTA (6.3) | High |
| `Neon Cyberpunk Team Video Call` | `part-four-cities-call` | Reach band, laptop frame (6.4) | Medium |
| `Neon Mentorship and Bright Ideas` | `part-mentor-feedback` | Participant journey (6.5) | High |
| `Neon Voxel Champions Ceremony` | `results-podium` | Results (7.1) | High |
| `Celebratory Virtual Team Victory Grid` | `results-celebration-call` | Closing band (7.3) | High |
| `Neon Voxel Circuit Grid` | `bg-pattern-tile` | Section background pattern (8.1) | High |
| `Neon Pixel Mountain River Divider` | `bg-divider-skyline` | Section divider (8.2) | High |
| `Neon Voxel Journey to the Stars` | `timeline-vertical` | Journey side rail (8.3) | Medium |

**28 images are mapped. One slot has no image: the e-certificate (7.2, `results-certificate`).** Do not wait for it. Build the certificate card as a **pure HTML and CSS component** (dark card, thin pixel-style accent border, corner brackets, empty "Participant name" and "Achievement" lines as placeholders, a shine sweep on hover, 8 degree cursor tilt). No image file needed.

**Possible swaps to check by eye:** `r1-seven-slides-path` and `timeline-vertical` (both are path or journey scenes), `r3-war-room-call` and `part-four-cities-call` (both are team video calls), and `r2-mentor-call-full` versus the other call screens. Pick the best-looking full-interface call for the Round 2 main slot.

---

## 3. Important: the Images Are Neon Cyan, the Site Is Dark Red

The filenames ("Neon...") and my earlier first prompt set indicate these images use a **cyan neon palette** (possibly with gold). The Catalyst Crew site uses a **dark Minecraft-style theme with a red accent and pixel type**. Left as they are, cyan images next to red UI will look like a mismatch. This overrides Brief Section 5.1.

Implement one shared setting so the owner can flip the look in seconds:

```css
:root {
  --img-tone: duotone; /* duotone | native */
}
```

**Mode `duotone` (default when the site accent is red):**
- Image filter: `grayscale(0.9) contrast(1.12) brightness(0.92)`.
- Overlay A: a flat layer in the site's `--accent` red with `mix-blend-mode: color` at opacity `0.55`. This recolours the whole image into a red-and-black tone while keeping the detail.
- Overlay B: `mix-blend-mode: soft-light` white-to-transparent radial highlight at opacity `0.12`, so glowing parts still pop.
- Overlay C: bottom fade into the page background and an edge vignette (as in Brief Section 5.1).
- Why this and not `hue-rotate`: rotating cyan to red would turn any gold areas blue. Greyscale plus a colour layer gives every image the same clean tone.

**Mode `native`:** show the images in their original neon colours with only the fade and vignette. Use this only if the site already has a cyan accent.

Rules:
1. Apply the tone inside `ShowcaseImage` and `DeviceFrame`, so it is automatic for every image.
2. The `hero-main` image and the three laptop-frame images (`r2-mentor-call-full`, `sponsors-meeting-full`, `r3-demo-judges`) must be checked first. Capture a before and after screenshot of each in both modes and save them under `/docs/screenshots/tone-compare/`.
3. Do **not** tone `bg-pattern-tile` above 0.08 opacity or it will fight the content.
4. Text and UI overlays on top of the images stay in the site's own colours.

---

## 4. Per-Section Usage (same as the Brief, with the real slugs)

| Section | Slugs |
|---|---|
| Hero | `hero-main` |
| Reach and stats | `india-network`, `part-four-cities-call` |
| Tracks | `ten-tracks-grid` |
| Journey rail | `timeline-vertical` |
| Chapter 01 (Round 1) | main `r1-seven-slides-path`; floating `r1-idea-spark`, `r1-team-planning`, `r1-deadline-hourglass` |
| Chapter 02 (Round 2) | main `r2-mentor-call-full` (laptop frame, 3D tilt); floating `r2-mentor-panel`, `r2-waiting-room`, `r2-pitch-screenshare` |
| Chapter 03 (Round 3) | main `r3-sprint-10hr` (full-bleed); floating `r3-war-room-call`, `r3-demo-judges`; card `r3-submission-checklist` |
| Participant experience | `part-presenting`, `part-making-ppt`, `part-mentor-feedback`, `part-find-teammate` |
| Sponsors | `supported-by-strip`, `sponsors-meeting-full`, `sponsors-handshake` |
| Results | `results-podium`, certificate (CSS component), `results-celebration-call` |
| Backgrounds | `bg-pattern-tile`, `bg-divider-skyline` |

All motion, timing, mobile behaviour, accessibility and the verification checklist remain exactly as in the Implementation Brief (Sections 3 to 8).

---

## 5. Extra Verification for This Addendum

- [ ] Every slug in Section 2 resolves, or the fallback block shows (certificate is CSS, not an image).
- [ ] Each image was opened and visually confirmed against its role; changes listed in the report.
- [ ] Tone toggle works by changing only `--img-tone`.
- [ ] No filename with spaces, `&` or `'` is referenced anywhere in code.
- [ ] Final report lists: the folder used, files renamed, mapping changes made, and tone-compare screenshots.

---

## 6. Paste This into Antigravity (short version)

> The images are already in the project folder under their original generator names. Read `Catalyst-Hack-2026-Antigravity-Implementation-Brief.md` and then `Catalyst-Hack-2026-Antigravity-Addendum-Image-Names.md` (the addendum overrides the brief for filenames, image tone and the certificate). Start with Step Zero (find the folder, copy originals, create web-safe slug copies, run optimisation). Open every image to confirm it matches its role, fix the mapping if it does not, and report changes. Apply the red duotone tone by default through the `--img-tone` variable. Build the certificate as an HTML and CSS card. Then continue with the implementation order from the brief, committing after each section on branch `feat/catalyst-hack-images`.
