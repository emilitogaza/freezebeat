# Freezebeat

Landing page for Freezebeat, a browser app for freeze dance, dance stop and musical statues. It plays royalty-free, credited tracks and pauses them at random within a min and max play time the host sets. The landing page lives in the `app/(site)` route group with the site header and footer, the app is `app/play` without them. Next.js 16, React 19, Tailwind 4, no CMS and no database.

# Content and sections

- The page is `content/landing.json`: `metadata` plus `sections`, each with a `type`. `app/(site)/page.tsx` types the JSON and renders it through a switch on `type`. A wrong or misspelled field fails `pnpm typecheck`, an unknown `type` fails `pnpm build`.
- Sections live in `sections/` with etus's names, `hero-split.tsx` exports `HeroSplit`. Each is `Section` around `Container` (`components/layout/`) with `SectionIntro` for overline, title, description and buttons.
- To add one, port it from etus with plain strings for text, `{ label, href }` for links, then add its props to `Section` and a `case` in `app/(site)/page.tsx`.
- Icon names in the JSON must be in `components/icons.tsx`.

# Tooling

- pnpm only, never npm or yarn.
- Biome formats and lints: `pnpm check` writes, `pnpm check:ci` only checks. No Prettier or ESLint.
- Before handing work back run `pnpm check:ci`, `pnpm typecheck` and `pnpm build`.

# Next.js 16

This is not the Next.js you know. Read the guide in `node_modules/next/dist/docs/` before writing code you are unsure about.

- There is no middleware. Do not add a middleware file.
- `params` and `searchParams` are Promises, await them.

# Style

- Colors are semantic tokens in `app/globals.css`. `ink` is text (`text-ink`, `text-ink-dim`, `text-ink-flip`), `fill` is a surface (`bg-fill`, `bg-fill-raised`, `bg-fill-dark`), `border-border` is borders, `bg-brand` takes `text-brand-ink`. Never an `ink` token as a background or a `fill` token as text.
- `cardTheme()` themes a card (`Base`, `Brand`) by remapping the tokens inside it, children keep using the plain tokens.
- Radius only from the scale in `app/globals.css`, `rounded-1` to `rounded-16`, the same as etus. Never `rounded-full` and never Tailwind's own names (`rounded-md`, `rounded-lg`). Buttons, chips and tags are almost round: about 40 % of their height, to the nearest step.
- Lucide icons only, sized with `icon-N` (`icon-5`), heavier with `icon-bold`.
- Hover effects only on links and buttons.
- No UI libraries: no shadcn, Radix, Headless UI or cva. `cn()` is in `lib/utils.ts`, `asChild` goes through `lib/slot.tsx`. `motion/react` only through `m`, inside the `MotionProvider` in `app/layout.tsx`.

# House rules

- Never commit, branch, push or create a repo. Leave changes in the working tree.
- No comments that explain why an edit was made. Comment only what the code cannot say.
- Keep it small: no i18n, no CMS layer, no files for later.
