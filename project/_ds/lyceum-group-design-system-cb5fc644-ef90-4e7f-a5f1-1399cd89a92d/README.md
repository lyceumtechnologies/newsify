# The Lyceum Group — Design System (Oxford Royal)

A brand & UI design system for **The Lyceum Group**, parent of **American Lyceum International School (ALIS)** — an international school network founded in **1984**, operating **50+ branches** with **10,000+ students** and **2,000+ teachers** (Pakistan plus USA / UK / Oman presence).

The decided visual language is **"Oxford Royal"** — a refined, institutional-but-warm system built from the Lyceum crest: **royal navy + marigold gold**, with teal / sky / rose accents on a cool blue-grey canvas. It is the design language of **PlanIt**, the group's teacher-planning & academic-management product, and is the canonical theme for all new Lyceum interfaces.

---

## What this brand is

The Lyceum Group pairs a **heraldic crest** (open book, crown, graduation cap, molecular/STEM node) with aspirational, imagination-first messaging ("**Where imagination grows**", "**Become a Lyceonian!**"). Pedagogy centres on **Whole Brain Teaching**, **STEM/STEAM**, and **Programming & Robotics**, spanning **Montessori → O-Levels**. Oxford Royal translates that heritage into a calm, trustworthy, modern product aesthetic — royal navy chrome, gold for accents/achievement, soft blue-grey surfaces.

### Products represented
1. **PlanIt — Academic Management Portal** *(primary product; this system's source of truth).* A multi-role planning app: **Teacher** (Today dashboard, Daily/Weekly/Semester planners, Reflections, Remarks, Ask-for-Guidance), **TRO/Coordinator** (review queue, teachers), **AMG** (curriculum planning & rollout), **Principal** (campus overview), **Branch Manager** (network overview). Navy gradient sidebar + light workspace, semester-based planning data, subject colour-coding.
2. **Marketing website** (`lyceumgroupofschools.com`, `thelyceumgroup.org`) — admissions-driven public site: hero rotator, program cards, stats, branch finder, franchise, footer. Re-skinned here into Oxford Royal.

> UI kits in `ui_kits/` recreate **(a)** the PlanIt portal and **(b)** the marketing website.

### Sources consulted
- **PlanIt reference project** (Oxford Royal source of truth): Claude design project `047269b4-e8ce-4c97-a320-6fafdab3aa6a` — `index.html`, `oxford-royal.css`, `shell.jsx`, `app.jsx`, `data.jsx`, `icons.jsx`, plus role/page modules. `oxford-royal.css` and `icons.jsx` were copied in verbatim as canonical assets.
- `https://lyceumgroupofschools.com` & `https://www.thelyceumgroup.org` — public marketing site (structure, copy, programs, stats).
- Uploaded crest: `uploads/lyceum group logo.png.png`. Crest assets `assets/lyceum-crest.png` (shield only) + `assets/lyceum-logo.png` carried over from the PlanIt project.
- Brand colours align with the PlanIt theme tokens (navy `#21458F`, gold `#F2B233`).

---

## CONTENT FUNDAMENTALS — how Lyceum writes

**Two registers.** (1) **Marketing**: warm, aspirational, sells belonging — ALL-CAPS hero headlines with airy spacing, bolded key phrases, exclamation energy. (2) **Product (PlanIt)**: calm, precise, supportive — short labels, plain-spoken helper text, never shouty.

**Voice:** institutional "we / our"; addresses families as "**your child**" and brands students "**Lyceonians**". In-product it speaks *to the teacher* warmly and practically: *"Good morning, Saira"*, *"6 of 8 periods planned"*, *"1 reflection due · by 16:00"*, *"Ask for guidance"*, *"Add a quick reflection right after each class — what worked, who struggled, next step."*

**Casing:** marketing heroes ALL-CAPS; product uses **Title Case** for nav & buttons, **UPPERCASE micro-labels** with wide tracking for field labels and section eyebrows (e.g. `OBJECTIVES`, `WORKSPACE`, `ACTIVITIES`). Dates and codes are mono (`Wk 3 · May`, `08:40`).

**Tone devices (product):** progress as plain fractions ("5 of 8 periods planned · 3 reflections still to add"), status pills ("on track", "2 open", "Pending", "Approved"), gentle nudges, time-anchored cues ("Up next · 08:40"). Coordinator feedback is encouraging then specific (*"Loved the bar-model intro! For the 4 students struggling…"*).

**Person & numbers:** real Pakistani names (Saira Khan, Ayesha Malik, Dr. R. Hashmi), grades/sections (Grade 3A · R-204), subjects abbreviated (ENG, MAT, SCI, SOC, URD, ISL). Proof points on marketing: **10000+ Students · 2000+ Teachers · 50+ Branches.**

**Emoji:** essentially none in product chrome; a single mood emoji (🙂) may appear inside a teacher's own reflection entry. Marketing uses no emoji.

**Microcopy bank:** `Apply Now` · `Become a Lyceonian!` · `Open planner` · `Ask for guidance` · `Add` · `Export` · `Find your nearest campus` · `Read More`.

---

## VISUAL FOUNDATIONS — Oxford Royal

**Color.** Primary **royal navy `#21458F`** (deepens to `#16306A` when pressed / for the sidebar gradient). Secondary **marigold gold `#F2B233`** for accents, badges, active-icon highlights, achievement. Functional accents: **teal `#2DB3A6`** (success/positive, progress fills), **sky `#4A90C2`** (info), **rose `#D64545`** (alerts). Text is deep navy ink `#182A52`; the whole UI sits on cool blue-greys (`--bg #F4F6FB`, `--paper #F8FAFD`, surfaces white). Planner content is colour-coded by subject (English blue, Math purple, Science teal, etc.). Full ramps + tints in `colors_and_type.css` / `oxford-royal.css`.

**Type.** **Inter** for all UI/body (400–800). **Sora** as the display face (`.display`, weights 500–600) for big headings, dates, and hero numerals — gives a soft, confident editorial voice. **JetBrains Mono** for times, codes, week labels, `⌘K`. Headings are tight-tracked (`-.02em`); h1 28px, h2 20px, h3 15px; display scales 24–32 in-app and larger on marketing. Uppercase micro-labels (11px, `.08em`).

**Spacing & layout.** 4-pt rhythm. The product is an **app shell**: fixed 248px navy sidebar + 60px sticky topbar + scrolling `--bg` workspace (`max-width 1640px`, 24–28px padding). Content is organised into **cards** and **tables** on a 12–16px gap grid. Marketing uses a centred ~1180px column with alternating white / tinted bands.

**Backgrounds.** Calm and flat — solid `--bg` / `--paper`, white cards. The **signature gradients** are reserved: the **royal sidebar** (`#21458F → #16306A`), the soft **AI/guidance gradient** (`--ai-grad`, navy→teal→gold tint), and gold badge gradients. No noise, no heavy hero gradients in-product.

**Imagery vibe.** Marketing: warm, natural-light, people-first campus photography (bright, lightly saturated, optimistic). Product: imagery-light — relies on the crest, colour-coding and typography rather than photos.

**Cards.** White, `--line` 1px border, `--r-lg` (16px) radius, soft navy-tinted `--shadow-sm`. Optional `card-h` header with hairline divider + `card-b` body. Coloured top-border (4px) used to categorise (months, subjects). **No left-accent-border cliché.**

**Borders & radii.** Hairlines `--line #DAE2F1` / `--line-soft #E9EEF8`. Radius scale 6 → 28px; **pills (999px)** for buttons, badges and search. Inputs 10–12px radius.

**Shadows / elevation.** Three soft, **navy-tinted** tiers (sm/md/lg) — never pure black, never harsh. The sidebar crest mark gets a stronger navy glow (`0 4px 12px rgba(22,48,106,.35)`).

**Buttons.** Pill-shaped. `primary/clay` = navy fill white text (hover → `--clay-2`); `gold` = marigold fill, navy text; default = white with `--line` border (hover → `--paper`); `ghost` = transparent. `.sm` and `.icon` (34/28px circle) variants. Press = `translateY(1px)`.

**Motion.** Restrained and quick — `.12–.15s` background/border transitions, 1px press nudge, gentle hover fills on rows/nav. Marketing adds a hero tagline cross-fade (`--ease-out`). No bounce, no parallax.

**Hover / press / focus.** Hover: rows & nav items take a translucent fill (`rgba(255,255,255,.06)` on navy; `--paper` on light), buttons darken/lighten one step. Active nav item: translucent white pill with a **gold icon**. Press: `translateY(1px)`. Focus: navy border + 3px `--clay-tint` ring on inputs.

**Transparency & blur.** Sparingly — translucent white overlays for sidebar hover/active and the gold sidebar badge; AI panels use the soft tri-tone gradient. No frosted-glass overload.

**Fixed elements.** Sticky navy sidebar (full height) + sticky topbar (search, notifications bell with dot, role/profile chip with switcher menu). Crumb trail top-left.

---

## ICONOGRAPHY

**System.** PlanIt ships a **bespoke line-icon set** — see `assets/icons.jsx`. All icons are **single-stroke, 24×24 viewBox, `stroke-width` 1.6, round caps/joins, `currentColor`**, exported as a React `Icon` map (`Icon.Home`, `Icon.Calendar`, `Icon.AI`, `Icon.Book`, `Icon.Users`, `Icon.Chart`, `Icon.Bell`, `Icon.Search`, `Icon.ChevRight`, …). **Reuse this set verbatim** — do not redraw or swap in another library; it carries the brand's consistent geometric, friendly-but-precise weight. Color them `currentColor` (navy/mute in light UI, `#8FA5C8` idle → `#F7DA93` gold when a nav item is active, white on navy).

**The crest** is the signature mark: use `assets/lyceum-crest.png` (shield only) for the app sidebar mark (white rounded square, navy glow) and `assets/lyceum-logo.png` (crest + wordmark) for marketing headers/footers. Never recolour or redraw the crest.

**Emoji / unicode:** avoided in chrome; one mood emoji may appear inside a teacher's reflection. Bullets/dots use the `Icon.Dot` glyph or `.pdot` element, not unicode.

**Assets in `assets/`:** `lyceum-crest.png`, `lyceum-logo.png`, `icons.jsx`.

---

## Foundations index (root files)

| File | Purpose |
|---|---|
| `README.md` | This document — context, content & visual foundations, iconography, index. |
| `colors_and_type.css` | Oxford Royal tokens (color ramps, surfaces, type families & scale, radii, shadows, spacing, motion) + semantic type helpers. |
| `oxford-royal.css` | **Canonical portable theme sheet** — tokens **and** component classes (`.card`, `.btn`, `.pill`, `.input`, `.tabs`, `.tbl`, `.av`, `.bar`, `.sidebar`, …). Load this for full UI. |
| `assets/` | `lyceum-crest.png`, `lyceum-logo.png`, `icons.jsx` (bespoke icon set). |
| `preview/` | Small HTML specimen cards for the Design System tab. |
| `ui_kits/school-portal/` | Hi-fi recreation of **PlanIt** (sidebar shell, Teacher Today dashboard, Weekly Plan, Remarks). |
| `ui_kits/marketing-website/` | Oxford-Royal recreation of the ALIS marketing site. |
| `SKILL.md` | Agent-Skill manifest for use inside Claude Code. |

---

## CAVEATS
- **Oxford Royal is the decided theme** (replacing an earlier navy/gold + Montserrat exploration). Fonts are **Inter / Sora / JetBrains Mono** — the theme's real faces, loaded from Google Fonts.
- **No photography assets** were available; marketing hero/program imagery uses neutral placeholders. Drop in real campus photography for production.
- PlanIt recreations are based on the linked reference project's code (source of truth) — faithful but simplified into reusable kit components.
- The CDN crest couldn't be downloaded from the sandbox; the uploaded/ported crest PNGs are used.
