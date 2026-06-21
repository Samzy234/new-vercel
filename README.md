# Oyelade Abdulsamad Taiwo — Portfolio

A personal portfolio for an architect and UI/UX designer, built with Next.js (App Router) and Tailwind CSS.

## Design system

- **Palette** — Ink `#0E0E0F`, Paper `#F4F2EE`, Paper-2 `#EDEBE7`, Stone `#C8BFB0`, Accent `#3B5BDB`, Amber `#B5863A`.
- **Type** — Space Grotesk (display), Inter (body), JetBrains Mono (labels/coordinates).
- **Signature element** — A subtle drafting-board grid overlay behind every section, with mono-type coordinate labels, echoing architectural presentation boards.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm run start
```

## Deploy on Vercel

1. Push this folder to a GitHub repo (or import it directly as a folder in the Vercel dashboard).
2. In [vercel.com/new](https://vercel.com/new), import the repo.
3. Vercel auto-detects Next.js — no config changes needed. Framework preset: **Next.js**, build command `next build`, output handled automatically.
4. Click **Deploy**. First build takes ~1–2 minutes.
5. Once live, add a custom domain under Project → Settings → Domains if needed.

No environment variables are required for this project.

## Adding your own project images

Architecture cards (`Architecture.tsx` → `ArchCard.tsx`) and UI/UX cards
(`UIUX.tsx` → `UIUXCard.tsx`) currently show CSS line-diagram placeholders.
To swap in real renders or screenshots:

1. Drop image files into `public/images/` (e.g. `public/images/project-01.jpg`).
2. In the project array (`PROJECTS` at the top of `Architecture.tsx` or
   `UIUX.tsx`), add an `image` field pointing at that path:
   ```ts
   {
     tag: "...",
     title: "...",
     meta: [...],
     diagram: "shape",
     image: "/images/project-01.jpg", // ← add this line
   }
   ```
3. That's it — the card automatically renders the real photo instead of the
   placeholder once `image` is set. No other code changes needed.

## Folder structure

```
app/
  layout.tsx        – fonts, metadata, root HTML shell
  page.tsx           – composes all sections
  globals.css        – design tokens, base styles, animations
components/
  ui/
    Cursor.tsx        – custom dot + ring cursor (desktop only)
    GridBackground.tsx – fixed drafting-grid watermark
    FadeUp.tsx          – scroll-triggered reveal wrapper
  sections/
    Navbar.tsx          – fixed nav + mobile slide-out menu
    Hero.tsx            – intro, roles, CTA
    Marquee.tsx         – infinite scrolling keyword strip
    Architecture.tsx    – featured architecture projects (+ ArchCard.tsx)
    UIUX.tsx            – UI/UX case studies (+ UIUXCard.tsx)
    Process.tsx         – 4-step design process
    Skills.tsx          – tool proficiency bars + competency pills (+ SkillBar.tsx)
    About.tsx           – personal story + interests
    Contact.tsx         – email, socials, CV download, footer
public/
  images/             – put your project photos/renders here
```

## Customizing content

- See "Adding your own project images" above for swapping placeholders for real work.
- Update copy directly in each section component — all content is colocated with its markup, no CMS layer.
- Swap the "OAT" initials placeholder in `About.tsx` for a real portrait image the same way (add an `<Image>` in place of the initials circle).
- Update social links and the CV download href in `Contact.tsx`.

## Notes

- Respecting `prefers-reduced-motion` is recommended as a follow-up: wrap marquee/scroll animations in a media query if needed for accessibility-sensitive deployments.
- The custom cursor and grid watermark are the two signature visual devices — keep both consistent if extending the design to new pages.

