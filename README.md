# rafey.space

The source of [rafey.space](https://rafey.space), the portfolio of Mohd Rafey: Software Engineer at Ethara AI and founder of [StudentSenior](https://studentsenior.com).

Built with Next.js 16 (App Router), React 19, Tailwind CSS v4 and Framer Motion. Deployed on Vercel.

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
| `data/projects.ts` | Every project: card text, tech stack, features, links, image and the "story behind the project" |
| `data/experience.ts` | Jobs and internships, newest first |
| `data/education.ts` | Degrees, plus certifications and awards |
| `data/skills.ts` | The skills grid |
| `data/socials.ts` | Contact links |

Project images go in `public/projectimages/` at 1920 × 870 to match the others. A project shows on the home page when `featured: true`. Every project gets its own page at `/projects/<slug>` and is added to the sitemap automatically.

## Pages

- `/`: hero, about, skills, experience, featured projects, education, contact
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
