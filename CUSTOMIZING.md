# ✏️ How to Customize Your Portfolio

Everything on the website is controlled by **one file**:

```
src/data/profile.js
```

Open it in your editor — every field has a `// ← replace` comment showing what to change. After editing, save and the running site updates instantly (`npm run dev`).

---

## 1. Basic Info (name, email, tagline, resume)

In `src/data/profile.js` → `profile` object:

| Field            | What it controls                        |
|------------------|-----------------------------------------|
| `name`           | Your name in the navbar + hero          |
| `tagline`        | Subtitle under your name                |
| `heroDescription`| Short intro paragraph in hero           |
| `email`          | Email in Contact section + mail button  |
| `location`       | 📍 line in Contact section              |
| `resumeFile`     | Path to your resume PDF                 |

**To replace the resume:** delete `public/resume.pdf` and copy **your own PDF file named exactly `resume.pdf`** into the `public/` folder.

## 2. About Me

In `about.paragraphs` — an array of strings. Each string = one paragraph. Add/remove freely.

```js
paragraphs: ["First paragraph...", "Second paragraph..."],
```

## 3. Skills

In `skillGroups`. Each group becomes one card, each skill becomes a badge:

```js
{ title: "Languages", skills: ["C++", "JavaScript", "Python"] },
```

To add a whole new group card, copy the block `{ ... },` and edit it.

## 4. Projects

In `projects`. Copy a block to add another project:

```js
{
  title: "My App",
  description: "What it does.",
  tech: ["React", "Node.js"],           // tags shown on card
  github: "https://github.com/you/repo",
  live: "",                             // leave "" if no live demo
},
```

## 5. Experience / Education Timeline

In `timeline`. Items display top-to-bottom in the order listed:

```js
{
  year: "2023 — Present",
  title: "B.Tech in Computer Science",
  subtitle: "Your College Name",
  description: "Details here.",
  type: "Education",        // just a label; anything works
},
```

## 6. Competitive Coding Profiles

In `codingProfiles`. For each platform update 3 things:

```js
handle: "@real-handle",                              // shown on the card
stat: "200+ problems solved",                        // rating / solved count
url: "https://leetcode.com/u/real-handle/",         // link when clicked
```

If you don't use a platform (e.g., no CodeChef), **delete that entire block**.

## 7. Social Links

In `socials` — replace URLs with your real profiles. Delete entries you don't want.

## 8. Changing Colors

Open `src/index.css` — only the top block matters:

```css
:root {
  --bg: #0a0e1a;        /* page background */
  --accent-1: #8b5cf6;  /* purple */
  --accent-2: #22d3ee;  /* cyan */
}
```

Change those hex codes and the whole site re-themes (gradients included).

---

## Running the site

```bash
npm install     # first time only
npm run dev     # start dev server (opens http://localhost:5173)
npm run build   # production build → dist/ folder
```

## Deploying free

- **Vercel / Netlify:** push code to GitHub → import repo → auto-deploys.
- Any static host works — run `npm run build` and upload the `dist/` folder.

Checklist before going live:
- [ ] Replaced all `← replace` placeholders in `src/data/profile.js`
- [ ] Put your real `resume.pdf` in `public/`
- [ ] Updated social/GitHub links
