# Nikita Salunke – Portfolio

Next.js 14 (App Router) + TypeScript + Tailwind CSS.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
```

## Edit content
All text lives in `src/data/`. Change a file there and the site updates; no component edits needed.
Replace the placeholder links in `src/data/profile.ts` and `src/data/projects.ts`.

## Structure
```
src/
  app/            layout, page, global styles
  components/
    layout/       Navbar, Footer
    sections/     Hero, Experience, Projects, Education, Skills, Achievements, Contact
    ui/           Section, Tag, Button, FilterTabs (reusable pieces)
  data/           profile, experience, projects, education, skills
public/           photo and resume PDF
```

## Deploy
Push to GitHub and import the repo in Vercel.
