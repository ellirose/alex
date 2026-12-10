# Alex Lynn Buntrock — Portfolio

Full-stack developer, graphic designer and video producer.

Next.js 15 (App Router) + Tailwind CSS 4 + TypeScript. A project-first, single-page portfolio in English,
Brazilian Portuguese and Spanish, with a bright Chile-inspired design system.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Structure

```
app/                 layout (fonts, i18n provider), page, globals.css (tokens, textures, shapes, motion)
components/
  layout/            Navbar (active-section pill, progress bar, mobile sheet), Footer
  sections/          Hero, Work (projects), Concepts (design gallery), Reel (video), About, Expertise, Toolkit (skills)
  work/ reel/        Project lightbox; video monitor and clip bin
  canvas/            useCanvas loop + AndesCanvas, TimelineCanvas, ToolSand
  motion/            RevealObserver, Counter, Tilt
  ui/                Icons, ToolIcon, Flag, Logo, LanguageSwitcher, SectionHeading
lib/                 dictionaries (all copy, 3 languages), i18n context, data (skills, credits), projects, gallery,
                     reel, toolIcons, random/noise helpers
public/              images/ portraits · projects/ project showcases · work/ design gallery · video/ client spots
                     media/ licensed photo (credited in the footer)
```

## Editing content

- **Copy:** `lib/dictionaries.ts` — every string exists in `en`, `pt` and `es` (TypeScript enforces matching keys).
- **Projects:** `lib/projects.ts` (platform, tags, stack, image) + `work.items` in the dictionaries (title, summary, highlights).
  The first project in the list is the featured one.
- **Skills:** `lib/data.ts` → `TOOL_GROUPS`; every tool needs an icon in `lib/toolIcons.ts`.
- **Language flags:** English → United States, Português → Brasil, Español → Chile (`lib/locales.ts`).

## Notes

- Canvas pieces pause off-screen and render a still frame for `prefers-reduced-motion`.
- Client video spots live in `public/video/<category>/` (MP4 + poster JPG); the list is in `lib/reel.ts`.
