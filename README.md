# Aslah — Digital Studio Portfolio

A cinematic, dark-themed, single-page portfolio site for a digital studio
(websites, mobile apps, video/AI video, and digital marketing) serving
businesses across the UAE. Pure frontend — no backend, database, or login.
You add and manage content by editing a few files and putting your media in
a folder, then redeploying.

---

## Running it locally

```
npm install
npm run dev
```

Open the address it prints (usually `http://localhost:5173`).

To build the production files:

```
npm run build
```

This outputs a static `dist/` folder you can deploy anywhere.

---

## How to add a video (step by step)

1. Put your video file in **public/media/videos/** (e.g. `public/media/videos/city-reel.mp4`), or skip this if you're linking to a YouTube/Vimeo video instead.
2. Open **src/data/works.ts** and add a new entry to the `works` array:

   ```ts
   {
     id: 'city-reel',               // unique, no spaces
     title: 'Cinematic City Reel',
     description: 'A moody AI-generated city flythrough.',
     category: 'AI Videos',         // any label you like — works are grouped by this
     aspect: '16:9',                 // '16:9' | '1:1' | '9:16' — match your video's shape
     videoSrc: '/media/videos/city-reel.mp4',
     // or, instead of a local file: videoSrc: 'https://www.youtube.com/watch?v=...',
     date: '2026-09-01',            // controls sort order, newest first
     aiTools: ['Runway', 'Midjourney'],  // optional
     tags: ['cinematic', 'city'],        // optional
   },
   ```

   No separate thumbnail file is needed — for a local video file, the grid
   thumbnail is grabbed automatically from the video's first frame in the
   browser; for a YouTube URL, YouTube's own thumbnail is used.

3. Save, then run `npm run dev` to preview, or redeploy to see it live.

**To edit or remove a video:** find its entry in `src/data/works.ts` and change or delete it.

**Video sources:** `videoSrc` accepts either a local file path under `public/media/videos/`, or a YouTube/Vimeo URL (the modal auto-embeds those). Large videos are best hosted on YouTube/Vimeo rather than bundled with the site.

---

## How to add a website project

1. Take a screenshot of the site and save it in **public/media/projects/** (e.g. `public/media/projects/my-client.jpg`).
2. Open **src/data/projects.ts** and add a new entry to the `websiteProjects` array:

   ```ts
   {
     id: 'my-client',
     name: 'Client Name',
     category: 'Category, e.g. Restaurant',
     description: 'One short sentence about the site.',
     url: 'https://client-site.com/',
     screenshotSrc: '/media/projects/my-client.jpg',
     tags: ['Tag One', 'Tag Two'],
   },
   ```

3. Save, then run `npm run dev` to preview, or redeploy to see it live.

---

## Changing your profile photo

1. Put your photo in **public/media/profile/** (e.g. `public/media/profile/photo.jpg`).
2. Open **src/config/site.ts** and set:

   ```ts
   profilePhoto: '/media/profile/photo.jpg',
   ```

---

## Editing site text, services, process and contact info

- **Headline, subline, about text, WhatsApp numbers, email:** edit [src/config/site.ts](src/config/site.ts).
- **Services (Build / Create / Grow):** edit [src/data/services.ts](src/data/services.ts).
- **Process steps (Brief / Design / Build / Test / Launch):** edit [src/data/process.ts](src/data/process.ts).
- **Social preview image** (used for link previews on WhatsApp/social/search): replace [public/og-image.jpg](public/og-image.jpg) and keep it referenced in [index.html](index.html).

The Contact section intentionally shows only the two WhatsApp numbers and
the email address from `site.ts` — no contact form, no social links.

---

## Deploying

This is a static site — any static host works. For Vercel or Netlify:

1. Push this project to a GitHub repository.
2. **Vercel:** [vercel.com](https://vercel.com) → Add New → Project → import the repo → Deploy. (Framework preset: Vite.)
3. **Netlify:** [netlify.com](https://netlify.com) → Add new site → Import an existing project → pick the repo. Build command: `npm run build`, publish directory: `dist`.

No environment variables or extra setup are needed.

---

## Project structure, for reference

```
public/
  media/
    videos/        Your local video files, referenced from src/data/works.ts
    projects/       Screenshots for the Website Projects cards
    profile/        Your profile photo
  og-image.jpg      Social preview image (link previews)
src/
  components/      Reusable UI pieces (Navbar, Hero, Services, Projects, Works, Process, About, Contact, etc.)
  pages/
    Home.tsx         The single page that assembles all sections, in order
  data/
    works.ts          Edit this to add/edit/remove videos
    projects.ts        Edit this to add/edit/remove website projects
    services.ts         Build / Create / Grow service groups
    process.ts          Brief / Design / Build / Test / Launch steps
  config/
    site.ts            Editable site text, WhatsApp numbers, email, profile photo path
  lib/
    media.ts            YouTube/Vimeo URL helpers
```

## Tech stack

React + TypeScript + Vite + Tailwind CSS + Framer Motion. No backend.
