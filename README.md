# Karthik Wagle · developer profile

An Instagram-inspired portfolio built with Next.js, Tailwind CSS, Framer Motion and Lucide.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build && npm start
```

## Update the content

Everything personal lives in `src/data/`. No component changes are needed.

| To change | Edit |
| --- | --- |
| Name, bio, links, resume | `src/data/profile.ts` |
| Experience, education, certifications, achievements | `src/data/career.ts` |
| Grid posts and projects | `src/data/posts.ts` |
| Story cards (About Me) | `src/data/stories.ts` |
| Skills | `src/data/skills.ts` (logos live in `public/skills/`, from [Devicon](https://devicon.dev), MIT) |

Profile statistics are counted from this data, so they stay accurate.

The spider cursor follows the mouse or an active touch and is disabled for reduced motion.
Tune the effect using the constants at the top of `src/components/layout/CustomCursor.tsx`.

- **Photo:** replace `public/profile.jpg` (square).
- **Screenshots:** add square images to `public/projects/` and list them in the post's `images`.
  Remove the `art(...)` wrapper (use `shot(...)`) to drop the "Illustrative preview" badge.
- **Resume PDF:** replace `public/Karthik-Wagle-Resume.pdf` (or change `resumeUrl`). The file is public,
  including any phone number or address inside it.

## Still to fill in

- Vighneshwara Caterers and Civic Issue Reporting System: repository, live demo and real screenshots.
- AI FinGuard: real screenshots.
- Niveus Solutions: start date and what you work on.

## Deploy

Import the repository into [Vercel](https://vercel.com/new). The production URL is picked up
automatically for SEO tags and the sitemap. For a custom domain or another host, set
`NEXT_PUBLIC_SITE_URL` (for example `https://example.com`) before building.
