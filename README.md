# rafey.space

The source of [rafey.space](https://rafey.space), the portfolio of Mohd Rafey: Software Engineer at Ethara AI and founder of [StudentSenior](https://studentsenior.com).

Built with Next.js 16 (App Router), React 19, Tailwind CSS v4 and Framer Motion. Deployed on Vercel.

## Design and motion

One dark theme ("Crimson Tile"): colours, fonts (Geist, Geist Mono) and the tile wall live in `app/globals.css`.

- The hero entrance is plain CSS (`.rise`, `.settle`), so it starts at first paint. The headline never starts fully transparent, so it doesn't delay LCP.
- Scroll reveals use `components/motion/Reveal.tsx` (Framer Motion `m` components under a strict `LazyMotion`, 400-450 ms, 12 px, 50 ms stagger, once).
- The intro loader (`components/layout/IntroLoader.tsx`) is CSS-only, about 0.8 s, shown once per session, never with reduced motion or without JS, and never blocks clicks. The page is rendered underneath the whole time.
- Reduced motion: Framer Motion drops transforms (`MotionConfig reducedMotion="user"`) and a CSS rule collapses every keyframe and transition.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Use `npx next dev -p 3001` if port 3000 is taken.

## Edit the content

All text lives in `data/`, so most updates never touch a component:

| File | What it holds |
|---|---|
| `data/home.ts` | The six projects in the home page's Work grid (short card copy, tags) and the headline numbers |
| `data/projects.ts` | Every project: card text, tech stack, features, links, image and the "story behind the project" |
| `data/experience.ts` | Jobs and internships, newest first, each with a one-line `summary` for the home timeline |
| `data/education.ts` | Degrees, plus certifications and awards |
| `data/socials.ts` | Contact links and the résumé URL |

Project images go in `public/projectimages/` at 1920 × 870 to match the others. The home page shows the projects listed in `data/home.ts`. Every project gets its own page at `/projects/<slug>` and is added to the sitemap automatically.

## Pages

- `/`: hero, tech strip, work, why me, experience (with education), open source, certifications, contact
- `/projects`: all projects, filterable by Personal and Client
- `/projects/[slug]`: one project with its story
- `/coding-activity`: live coding stats from [Waqt](https://github.com/mohdrafey1/Waqt), my self-hosted WakaTime alternative
- `/puzzle-arrow/privacy-policy`: privacy policy for the Puzzle Arrow app

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
