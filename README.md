# Ashley's portfolio

A one-page portfolio for Ashley, a Biosystems Engineering student at the University of Nairobi who also builds for the web. Its one job is to introduce her warmly and make it easy to get in touch.

**Live:** [ashleys-portfolio.vercel.app](https://ashleys-portfolio.vercel.app)

## The idea

A growing plant in her colours. A warm white page, brown for ground and warmth, and a touch of purple for the web work. As you scroll, a root line draws itself down the left edge (`components/Roots.tsx`), from a seedling growing out of her portrait down to the contact section. Biosystems is the living system under the web work.

Sections: **Hero** (her name, tagline, arched portrait) · **About** (statement plus a facts list) · **Focus** (Biosystems Engineering and Web development side by side) · **Projects** (hidden until there are some) · **Contact**.

## Editing it

Everything personal is in **one file, `lib/profile.ts`**:

- `PROFILE`: name, tagline, school, degree, role, location, the about paragraphs, email and links.
- `FOCUS`: the two focus panels and their tags.
- `PROJECTS`: empty for now. Add an entry (`title`, `summary`, `tags`, optional `href`) and the Projects section appears automatically.

**Before sharing the site widely:** the email and the GitHub and LinkedIn links in `lib/profile.ts` are still `TODO` placeholders. Until they're filled in, the contact section shows a plain note.

Photos are in `public/images/`.

## Run it

```bash
npm install
npm run dev          # http://localhost:3020
npm run build
npm run typecheck
```

Pushing to `main` deploys to Vercel.

## Design

`DESIGN.md` has the palette (paper, latte, cocoa, caramel, plum, violet), the type (Bricolage Grotesque with Figtree), the layout and what was deliberately avoided. Animations respect the reduced-motion setting.

## Built with

Next.js 14 (App Router), React 18, TypeScript and Tailwind CSS, with self-hosted fonts through Fontsource.
