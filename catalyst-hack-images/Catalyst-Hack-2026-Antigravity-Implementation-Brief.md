# Catalyst Hack 2026: Image Integration Brief for Antigravity

**Audience:** the coding agent in Antigravity IDE working on the existing Catalyst Crew website.
**Goal:** place 29 prepared images into the existing site so that opening the page gives an immediate "wow", with cinematic motion, but stays clean, fast and on-theme (dark, Minecraft-inspired, game-HUD, red accent, pixel type).
**Quality bar:** premium game-launch-page feel. Not a template, not a slideshow, not gimmicky.

---

## 1. Ground Rules (read before writing code)

1. **Inspect first, do not assume.** Detect the framework (Next.js / React / Vite / plain HTML), styling system (Tailwind / CSS modules / styled), animation libs already installed (Framer Motion, GSAP, Lenis) and the existing design tokens (colours, fonts, spacing, `--accent`). Reuse them. Only add a library if none exists: prefer **GSAP + ScrollTrigger** for pinned and scrubbed scroll, **Framer Motion** for component-level motion, **Lenis** optional for smooth scroll.
2. **Work on a new git branch** `feat/catalyst-hack-images`. Commit in small steps (one per section).
3. **Do not delete or rewrite existing content, routes or components.** Only add or enhance the Catalyst Hack 2026 area and shared components. If a section already exists, upgrade it in place.
4. **Do not invent facts.** Use only the data in the "Allowed copy" list (Section 9). Winners, finalists, judges and sponsor names are **not available**: build empty states or data-driven slots for them.
5. **Never present the images as real event photos.** They are AI illustrations. Use `alt` text that describes them as illustrations, and add a small, tasteful caption "Illustration" in galleries. Real photos replace them later.
6. **Use the theme tokens, not hard-coded colours.** The images may be generated in a slightly different palette, so apply the harmonisation layer in Section 5.
7. **Mobile first.** Everything must degrade gracefully: no horizontal scroll, no pinned sections under 768 px, no heavy parallax on touch devices.
8. **Respect `prefers-reduced-motion`:** disable parallax, pin and scrub, keep simple fades.
9. **No layout shift:** every image has fixed width and height or aspect-ratio.

---

## 2. Asset Folder, Naming and Manifest

Create the folder (adjust to the framework's static path, for example `public/`):

```
/public/images/catalyst-hack-2026/
```

Final filenames the owner will drop in (source format may be `.png` or `.jpg`; Section 7 converts to WebP/AVIF). The number is the prompt number from the prompt document, so it never changes.

| # | Filename (base) | Ratio | Used in |
|---|---|---|---|
| 1.1 | `hero-main` | 16:9 | Hero background |
| 1.2 | `india-network` | 16:9 | Reach / stats backdrop |
| 1.3 | `ten-tracks-grid` | 16:9 | Tracks section header |
| 2.1 | `r1-idea-spark` | 4:3 | Round 1 chapter, secondary |
| 2.2 | `r1-team-planning` | 4:3 | Round 1 chapter, secondary |
| 2.3 | `r1-seven-slides-path` | 16:9 | Round 1 chapter, main |
| 2.4 | `r1-deadline-hourglass` | 1:1 | Round 1 chapter, floating card |
| 3.1 | `r2-mentor-call-full` | 16:9 | Round 2 chapter, main (laptop frame) |
| 3.2 | `r2-mentor-panel` | 4:3 | Round 2 chapter, secondary |
| 3.3 | `r2-waiting-room` | 4:3 | Round 2 chapter, secondary |
| 3.4 | `r2-pitch-screenshare` | 16:9 | Round 2 chapter, floating |
| 4.1 | `sponsors-meeting-full` | 16:9 | Sponsors section (laptop frame) |
| 4.2 | `sponsors-handshake` | 16:9 | "Become a partner" CTA |
| 4.3 | `supported-by-strip` | 21:9 | Behind the Supported By logos |
| 5.1 | `r3-sprint-10hr` | 16:9 | Round 3 chapter, full-bleed main |
| 5.2 | `r3-war-room-call` | 16:9 | Round 3 chapter, secondary |
| 5.3 | `r3-demo-judges` | 16:9 | Round 3 chapter, secondary |
| 5.4 | `r3-submission-checklist` | 1:1 | Round 3 deliverables card |
| 6.1 | `part-presenting` | 16:9 | Participant journey |
| 6.2 | `part-making-ppt` | 4:3 | Participant journey |
| 6.3 | `part-find-teammate` | 1:1 | "No team? Find teammates" CTA |
| 6.4 | `part-four-cities-call` | 16:9 | Reach / community band |
| 6.5 | `part-mentor-feedback` | 4:3 | Mentorship card |
| 7.1 | `results-podium` | 16:9 | Results section |
| 7.2 | `results-certificate` | 4:3 | Certificates card |
| 7.3 | `results-celebration-call` | 16:9 | Closing band |
| 8.1 | `bg-pattern-tile` | 1:1 tile | Section backgrounds |
| 8.2 | `bg-divider-skyline` | 21:9 | Section dividers |
| 8.3 | `timeline-vertical` | 9:16 | Journey side rail |

**Before the images exist:** wire everything to these paths and add a graceful fallback (a dark gradient block with the correct aspect ratio and a subtle pixel-grid) so the site never shows broken image icons.

---

## 3. Reusable Components to Build

Build these once, then use them across sections. Keep them typed, small and documented with a short comment.

1. **`<ShowcaseImage>`**: props `src`, `alt`, `ratio`, `priority`, `variant` (`bleed | card | float`), `parallax` (0 to 1), `reveal` (`mask | fade | none`), `caption`. Handles responsive `srcset`, lazy loading, aspect-ratio, edge-fade mask, grading overlay and the reveal animation.
2. **`<DeviceFrame>`**: wraps a 16:9 image in a minimal dark laptop or browser frame (thin bezel, small pixel-style top bar with three dots, subtle red rim glow). Used for every video-call image so they look like real screens. Includes optional 3D tilt on scroll.
3. **`<FloatingCard>`**: small framed image (4:3 or 1:1) with slow idle float (±6 px, 6 s ease-in-out loop) and its own parallax speed.
4. **`<PinnedChapter>`**: a scroll-pinned section with a chapter number, title, date, description and an image stage. Uses ScrollTrigger scrub on desktop, simple stacked layout on mobile.
5. **`<StatCounter>`**: counts up when 40% visible, pixel font, thin red underline. Accepts the real numbers only.
6. **`<SectionDivider>`**: uses `bg-divider-skyline` with a parallax horizontal drift.
7. **`<GradeOverlay>`**: the harmonisation layer from Section 5, applied inside `ShowcaseImage` by default.

---

## 4. Page Flow and Section-by-Section Spec

Page order for the Catalyst Hack 2026 experience:

1. Hero → 2. Reach and stats → 3. Tracks → 4. The Journey (Round 1, 2, 3) → 5. Participant experience → 6. Sponsors → 7. Results and certificates → 8. FAQ (existing) → 9. Closing CTA.

### 4.1 Hero (the first-second "wow")

- **Image:** `hero-main` full-bleed, `priority`, no lazy loading, preload in the document head.
- **Layout:** image covers the viewport (`100svh`), headline and CTAs sit in the dark negative space (usually left or top). Bottom 25% fades into the page background with a gradient mask so there is no hard edge.
- **Load sequence (about 2.4 s total):**
  1. Black screen with a pixel-style loader line. If the site already has a loader, reuse it. Copy may say "WORLD LOADED" only if the existing site already uses that phrase.
  2. Image fades in while scaling from `1.14` to `1` (ease `power3.out`, 2.2 s).
  3. Headline reveals line by line with a pixel-dissolve or clip-path wipe (0.08 s stagger).
  4. Stat chips and CTA buttons rise in last (y 16 px to 0, fade).
- **Interaction:** mouse parallax on desktop (image moves ±14 px, foreground glow ±24 px). On scroll, the image drifts upward at 0.3x speed and darkens slightly.
- **Extras:** a slow red light sweep across the image every 8 s (a gradient overlay moving with `mix-blend-mode: screen`, opacity max 0.18). A very subtle film-grain overlay (opacity 0.05).
- **Acceptance:** no layout shift, LCP under 2.5 s on a mid-range phone, text contrast at least 4.5:1.

### 4.2 Reach and Stats

- **Images:** `india-network` as backdrop, `part-four-cities-call` as a framed card on the right (inside `DeviceFrame`).
- **Layout:** `india-network` at 35% opacity behind a row of six `StatCounter` tiles: **571 participants, 199 teams, 165 colleges, 96 cities, 10 tracks, ₹20,000 prize pool** (see Section 9 for the exact wording to use).
- **Motion:** backdrop drifts slowly (scale 1.05 to 1.0 on scroll). Counters run once per page view.
- **Detail:** thin red connector lines (SVG) may draw from each stat tile to the image, using `stroke-dashoffset` on scroll. Keep it subtle.

### 4.3 Tracks

- **Image:** `ten-tracks-grid` as the section header visual, followed by the existing or new interactive track cards.
- **Layout:** image full width with masked edges (fade on left, right and bottom), 60 vh height on desktop, 36 vh on mobile.
- **Motion:** image rises into view with a clip-path wipe from bottom to top (0.9 s). Track cards below stagger in. On card hover, lift 6 px, red border glow, small pixel-cursor change.
- **Content:** the 10 tracks from Section 9.

### 4.4 The Journey (the centrepiece)

One long section with three chapters. Desktop: **pinned and scrubbed**. Mobile: stacked.

- **Side rail:** `timeline-vertical` as a narrow sticky element on the left (desktop only), with a red progress line that fills as the user scrolls through the three chapters. Three markers light up at each round.
- **Chapter layout (each chapter):** big pixel-font chapter number ("01", "02", "03"), title, date, 2-line description, then an image stage with one main image and two floating images that move at different parallax speeds (0.15, 0.35).
- **Transition between chapters:** the current stage dims and slides up 40 px while the next one clips in from the right (0.8 s). Use scrub so it follows the scroll.

**Chapter 01: Idea and PPT**
- Main: `r1-seven-slides-path` (wide, with clip-path reveal).
- Floating: `r1-idea-spark` (top-right), `r1-team-planning` (bottom-left), `r1-deadline-hourglass` (small, near the deadline date).
- Copy: Round 1 details from Section 9 (7-slide structure, deadline 26 Oct 2026).

**Chapter 02: Semi-Final Mentor Screening**
- Main: `r2-mentor-call-full` inside `DeviceFrame` with 3D tilt: `rotateX(16deg) to 0`, `scale(0.94) to 1` as it enters, with a soft red floor reflection.
- Floating: `r2-mentor-panel`, `r2-waiting-room`, `r2-pitch-screenshare`.
- Annotation chips connected by thin lines: "Mentor panel", "Screen share pitch", "Q and A". Only these labels.
- Copy: Round 2 details (31 Oct 2026, evaluation areas).

**Chapter 03: Grand Finale**
- Main: `r3-sprint-10hr` full-bleed within the pinned stage, with a slow zoom-in (1.0 to 1.08) across the chapter.
- Floating: `r3-war-room-call`, `r3-demo-judges` inside `DeviceFrame`.
- Deliverables card: `r3-submission-checklist` with the five deliverables listed beside it (prototype, source code, documentation, final presentation, live demo).
- Big counter "10 HOURS" counting up from 0 to 10 as the chapter enters.
- Copy: Round 3 details (1 Nov 2026).

### 4.5 Participant Experience

- **Images:** `part-presenting`, `part-making-ppt`, `part-mentor-feedback`, `part-find-teammate`.
- **Layout:** a 3-step horizontal story ("Build the deck", "Pitch it", "Learn from mentors") using the first three images in cards of different heights (masonry feel). `part-find-teammate` sits in a separate "No team? No problem" banner with a CTA to the teammate-finder form.
- **Motion:** cards stagger in with a 60 px rise and slight rotation (±1.5°) that settles to 0. On hover, the image zooms 1.04 and a red edge light travels around the border.

### 4.6 Sponsors and Partners

- **Images:** `supported-by-strip` (behind the logos), `sponsors-meeting-full` (framed), `sponsors-handshake` (CTA).
- **Layout:** top row "Supported By" with real partner logos (to be provided) sitting on top of `supported-by-strip`. Logos grey by default, full colour on hover. Below, `sponsors-meeting-full` in `DeviceFrame` on the left and a short partner pitch with a "Become a partner" button on the right over `sponsors-handshake` as a soft background.
- **Motion:** logos slide in as an infinite slow marquee if there are more than 5, otherwise stagger fade.
- **Note:** do not invent sponsor names. Use the existing site's sponsor data or placeholders.

### 4.7 Results and Certificates

- **Images:** `results-podium`, `results-certificate`, `results-celebration-call`.
- **Layout:** the podium sits behind three data-driven winner slots (Winner, Runner-Up, Finalists). If no winners data exists, show an elegant empty state: "Winners will be announced here."
- **Certificate card:** `results-certificate` tilts toward the cursor (max 8°) with a shine sweep. Text: "E-certificates for Semi-Finalists, Finalists and participants. Released within 15 days after the event."
- **Closing band:** `results-celebration-call` as a wide image with a "Thank you" line and a join-community button.

### 4.8 Backgrounds and Dividers

- **`bg-pattern-tile`:** repeat on alternate sections at 5 to 8% opacity with `background-attachment: fixed` on desktop (scroll on mobile).
- **`bg-divider-skyline`:** `SectionDivider` between the major sections, drifting 40 px horizontally across the scroll.

---

## 5. Global Polish Layer

1. **Image harmonisation (`GradeOverlay`)**, applied to every image so they all sit inside the site's theme even if the source palette differs:
   - Base filter: `saturate(0.9) contrast(1.05) brightness(0.95)`.
   - Overlay 1: a vertical gradient from transparent to the site's background colour at the bottom 30% (blends the image into the page).
   - Overlay 2: a low-opacity (0.10 to 0.18) layer using the site's `--accent` red with `mix-blend-mode: soft-light` to pull the colours toward the theme.
   - Overlay 3: inner vignette (`radial-gradient`, 0 to 0.35 black at the edges).
2. **Edge masks:** use `mask-image: linear-gradient(...)` on hero, tracks and results images so edges dissolve into the dark background instead of showing rectangles.
3. **Pixel accents:** a 1 px pixel-style border or corner brackets (the HUD look) on framed cards. Use the existing pixel font for numbers and labels only.
4. **Cursor glow (desktop only):** a soft red radial glow following the cursor at 8% opacity on dark sections.
5. **Scroll progress:** a thin red progress bar at the top of the page, if one does not exist.
6. **Smooth scroll:** Lenis (or the existing solution), `duration 1.1`, disabled for reduced-motion.
7. **Easing and timing standard:** entrances 0.7 to 0.9 s, `power3.out`; hover 0.25 s; parallax scrub 0.6 s smoothing.

---

## 6. Performance and Accessibility

- Convert all images to **AVIF and WebP** with sizes 640, 960, 1280, 1920 px wide (Section 7). Serve via `<picture>` or the framework's image component.
- Only `hero-main` is `priority`. Everything else `loading="lazy"` with `decoding="async"`.
- Target: LCP under 2.5 s, CLS under 0.05, total hero image under 250 KB at mobile size.
- Animate only `transform` and `opacity`. No animating `width`, `height`, `top` or `left`.
- Pause idle animations when the tab is hidden or the section is off-screen (IntersectionObserver).
- Meaningful `alt` text for each image (examples below). Decorative backgrounds and dividers use empty `alt=""` and `aria-hidden`.
- Keyboard focus styles on every interactive card. Colour contrast at least 4.5:1 for text over images (add a dark gradient behind text if needed).

**Alt text per image (illustrations):**

| File | Alt |
|---|---|
| `hero-main` | Illustration of a dark voxel world with a glowing laptop above a monolith, representing the Catalyst Hack 2026 hackathon |
| `india-network` | Illustration of a voxel map of India with glowing connections between cities |
| `ten-tracks-grid` | Illustration of ten glowing icon blocks representing the ten hackathon tracks |
| `r1-seven-slides-path` | Illustration of seven steps leading to a glowing crystal, representing the 7-slide idea round |
| `r2-mentor-call-full` | Illustration of an online mentor screening video call with mentors and a student team |
| `sponsors-meeting-full` | Illustration of an online meeting between event partners and the organizing team |
| `r3-sprint-10hr` | Illustration of a team coding through a 10-hour online build sprint |
| `results-podium` | Illustration of a winners podium |

For the remaining files, write similar short, factual descriptions that start with "Illustration of".

---

## 7. Image Optimisation Step

1. Create `scripts/optimize-images.mjs` using `sharp` (install if absent).
2. Input: `/public/images/catalyst-hack-2026/` originals (`.png` or `.jpg`). Keep originals in an `originals/` subfolder.
3. Output: `name-640.webp`, `name-960.webp`, `name-1280.webp`, `name-1920.webp` and the same four in `.avif`, quality 78 (WebP) and 55 (AVIF).
4. Generate a tiny blurred placeholder (`blurDataURL`) for each image and store it in a JSON manifest `images.manifest.json`: `{ name, width, height, ratio, blur }`. `ShowcaseImage` reads the manifest.
5. Add an npm script `"images": "node scripts/optimize-images.mjs"`.
6. Skip any file that is missing without failing the build.

---

## 8. Verification Checklist (the agent must run and report)

- [ ] Page loads with no console errors, with and without the images present.
- [ ] Lighthouse mobile: Performance 85 or higher, Accessibility 95 or higher.
- [ ] Hero: no CLS, image visible within 1 s on fast network, load sequence runs once.
- [ ] Journey: pinned scroll works on desktop at 1280, 1440 and 1920 widths, stacked on 390 px.
- [ ] No horizontal scroll at 360, 390, 768, 1024 and 1440 px.
- [ ] `prefers-reduced-motion` turns off parallax, pin and tilt.
- [ ] No hard-coded colours that ignore the theme tokens.
- [ ] No invented numbers, names or dates (cross-check with Section 9).
- [ ] All 29 image paths resolve, or show the fallback block.
- [ ] Take screenshots of each section at desktop and mobile and save them under `/docs/screenshots/`.

**Report back with:** files changed, components added, any library installed, screenshots, and anything that could not be done.

---

## 9. Allowed Copy and Facts

Use only these facts.

- **Event:** Catalyst Hack 2026, tagline "IDEATE • BUILD • IMPACT". Organised by Catalyst Crew Dev Community, in collaboration with Posterwa and AWS SBG PSIT. Fully online. Team size 2 to 5. Free to register. Registrations are closed.
- **Numbers:** 571 participants (use "571+" only if the site already uses a plus), 199 teams, 165 colleges (safe rounded claim: "160+ colleges"), 96 cities, 18 states and UTs, 10 tracks, prize pool up to ₹20,000 (Winner ₹12,000, Runner-Up ₹8,000). Do **not** show any participant number above 571.
- **Dates:** Registration opened 25 Sep 2026. Round 1 deadline 26 Oct 2026. Round 2 Semi-Final 31 Oct 2026. Round 3 Grand Finale 1 Nov 2026 (10 hours, online).
- **Round 1:** idea and PPT, maximum 7 slides (team and title, problem and users, solution, features and innovation, tech stack and architecture, impact feasibility and scalability, prototype roadmap and conclusion).
- **Round 2:** online mentor screening. Evaluates pitch, technical understanding, feasibility, scalability, execution readiness. ₹50 per member, only for shortlisted teams.
- **Round 3:** 10-hour online build. Deliverables: working prototype, source code, documentation, final presentation, live demo.
- **Tracks:** AI for Humanity; ClimateTech and Sustainability; Future of Education; FinTech and Financial Inclusion; Cybersecurity and Digital Trust; Smart Cities and CivicTech; AgriTech and Rural Innovation; AI Agents and Autonomous Systems; Blockchain for Real-World Impact; Open Innovation.
- **Judging weights:** Innovation 20, Solution Quality 20, Problem Understanding 15, Technical Feasibility 15, Impact 10, Scalability 10, Presentation 10.
- **Certificates:** e-certificates for Semi-Finalists and Finalists, participation certificates, released within 15 days after the event.
- **Official community:** WhatsApp group https://chat.whatsapp.com/JMueST1O52NEmwY7Xji92l
- **Not available (leave as empty states):** winners, finalists, judges, sponsor names and logos, real photos.

---

## 10. Master Prompt (paste this into Antigravity first)

> You are working on the existing Catalyst Crew website (dark Minecraft-inspired theme, red accent, pixel type). Read `Catalyst-Hack-2026-Antigravity-Implementation-Brief.md` fully before coding. Create branch `feat/catalyst-hack-images`. First inspect the repo (framework, styling, animation libraries, design tokens) and tell me what you found in 5 lines. Then implement in this order, committing after each step: (1) the folder `public/images/catalyst-hack-2026/` with fallback blocks, (2) the optimisation script and manifest, (3) the reusable components in Section 3, (4) the Hero, (5) Reach and Stats, (6) Tracks, (7) the pinned Journey with three chapters, (8) Participant Experience, (9) Sponsors, (10) Results, (11) global polish and backgrounds, (12) the verification checklist with screenshots. Use only the facts in Section 9. Do not rewrite existing content. Apply the harmonisation layer so all images match the site's theme. Report back using the format at the end of Section 8.
