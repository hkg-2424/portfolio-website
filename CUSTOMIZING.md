# ✏️ How to Customize Your Portfolio

Everything on the website is controlled by **one file**:

```
src/data/profile.js
```

Open it in your editor — every field has a comment showing what to change. After editing, save and the running site updates instantly (`npm run dev`).

---

## 1. Basic Info (name, email, tagline, resume)

In `src/data/profile.js` → `profile` object:

| Field             | What it controls                                  |
|-------------------|---------------------------------------------------|
| `name`            | Your name in the navbar + hero                    |
| `tagline`         | Subtitle under your name (split on `" at "`)       |
| `heroIntro`       | The intro paragraph in the hero                   |
| `availability`    | Green "open to..." badge in the hero              |
| `email`           | Email address used by the "Send an email" button  |
| `location`        | Location line in the Contact section              |
| `resumeFile`      | Path to your resume PDF                           |

**To replace the resume:** delete `public/resume.pdf` and copy **your own PDF file named exactly `resume.pdf`** into the `public/` folder.

---

## 2. About Me

`about.paragraphs` is an array of strings — the first one is rendered large as the lead paragraph, the rest as a two-column body.

```js
paragraphs: ["First paragraph...", "Second paragraph..."],
```

**The `{{totalSolved}}` token is special.** Wherever you write it, the site substitutes your live
problems-solved total across platforms (see section 7). Use it once:

```js
"Competitive programming runs alongside all of it, with {{totalSolved}}+ problems solved..."
```

`about.highlights` controls the 4 fact cards under the bio:

```js
highlights: [{ icon: "cap", label: "Student at IIT (ISM)", detail: "Computer Science & Engineering" }],
```

`icon` must be a **key from `src/components/Icons.jsx`** (no emoji on this site). Available keys:
`cap, briefcase, rocket, code, globe, chart, database, sparkles, brain, mail, pin, github, linkedin,
arrowUpRight, arrowUp, chevronDown, download, resume, lock, arrowDown`.
To add a new one, add an SVG `<path>` to the `icons` map in `Icons.jsx` — nothing else to update.

---

## 3. Skills

In `skillGroups`. Each group becomes one card, each skill becomes a badge:

```js
{
  icon: "code",                       // key from Icons.jsx
  title: "Programming Languages",
  accent: "violet",                   // violet | cyan | amber | emerald
  skills: ["C", "C++", "Python"],
},
```

---

## 4. Projects

In `projects`. **Cards are numbered 01, 02, 03… in array order** and all render at an identical
size, so put your strongest work first. Copy a block to add another project:

```js
{
  title: "SyncWave — Listen Together, In Sync",
  subtitle: "Optional small line under the title",
  description: "Two or three sentences. Keep it under ~45 words so cards stay even.",
  tech: ["React.js", "Node.js", "WebRTC"],
  github: "https://github.com/you/project",
  live: "",                           // "" hides the icon
  year: "2026",
  note: "Only for internal/private work — shown with a lock icon",
},
```

---

## 5. Experience & Education

In `timeline`. Entries render in array order with a badge coloured by `type`:

```js
{
  year: "May 2026 — June 2026",
  title: "Petrotechnical Intern",
  subtitle: "SLB (Schlumberger) — Navi Mumbai",
  description: "What you built and the measurable result.",
  type: "Experience",                 // Experience | Education | Achievement | Leadership
},
```

---

## 6. Competitive Programming — live stats ⚡

The "Platform Ratings" section shows the **highest rating you have ever reached**, never a
current/decaying rating.

### What is fetched live

`src/hooks/useCodingStats.js` runs once on page load and merges live API values over the numbers
saved in `codingProfiles`:

| Platform     | Live? | What it fetches                                                       |
|--------------|-------|-----------------------------------------------------------------------|
| Codeforces   | ✅    | peak rating, best rank, **exact** solved-problem count                |
| LeetCode     | ❌    | GraphQL sends no CORS headers, so a static site is blocked             |
| CodeChef     | ❌    | `/api/ratings/user/:handle` returns 403 to browsers                   |

The card renders identically whether the number came from the network or from your saved
values, so the API being down or you being offline never breaks the page — it just falls back to
the numbers you typed in. The live values simply replace them a moment after load.

### Updating your saved numbers

In `codingProfiles`, edit the fallback values after a contest:

```js
{
  key: "leetcode",                    // which fetcher to use: "codeforces"
  platform: "LeetCode",
  icon: "LC",
  handle: "explorer2424",             // username on that platform
  peakRating: 1800,                   // HIGHEST rating ever reached
  peakRank: null,                     // your BEST rank, or null to hide ranks entirely
  solved: 600,                        // problems solved
  barScale: 2000,                     // rating that fills the progress bar
  url: "https://leetcode.com/u/you/",
}
```

> **Rules that keep the site honest:** always store the *peak* rating, never a current one, and if
> you do store a rank make sure it is the lowest (best) rank you got on that platform.

### Making LeetCode / CodeChef live too

Create `.env.production` in the project root with a CORS proxy you trust:

```
VITE_CP_PROXY=https://your-proxy.example.com/?url=
```

Then uncomment the `leetcode` fetcher in `src/lib/cpStats.js` and add it to the `cpFetchers`
registry. Remember to rebuild — `.env.production` is baked in at build time.

---

## 7. Contact & social links

`socials` controls the social buttons. **The first entry becomes the primary button**, so keep
LinkedIn first if you want it to be the main call to action:

```js
socials: [
  { platform: "LinkedIn", url: "https://linkedin.com/in/you" },
  { platform: "GitHub",   url: "https://github.com/you" },
  { platform: "Email",    url: "mailto:you@example.com" },
],
```

The paragraph above the buttons comes from the `contact` object:

```js
contact: {
  text: "I'm currently open to software internships, full-stack collaboration, and ML / AI roles.",
},
```

---

## 8. The scroll background

The page has **one continuous background**. A fixed, full-screen layer (`ScrollBackdrop.jsx`) holds
one gradient "scene" per section; scrolling cross-fades between them like a film dissolve. Nothing
translates — only `opacity` changes, so the background never scrolls, drifts or shifts.

`backdropScenes` maps each section id to a CSS scene class. **Order must match the order the
sections appear on the page.**

```js
export const backdropScenes = [
  { id: "home",    theme: "scene-home" },
  { id: "about",   theme: "scene-about" },
  // ...
]
```

To recolour a scene, edit its rule in `src/index.css`. Each is just two or three `radial-gradient`s
over the base `--bg` colour — deliberately gradient-only, with no `filter: blur()`, because blurring
full-screen layers is expensive to composite while scrolling.

If you add or remove a section, update `backdropScenes` to match — a missing id simply contributes
an invisible scene rather than breaking anything.

Scrolling never triggers a React re-render: the hook writes `opacity` straight to the DOM on a
`requestAnimationFrame` tick, and a `ResizeObserver` re-measures when sections change height. Under
`prefers-reduced-motion: reduce` the backdrop stays frozen on the first scene.

---

## 9. Section headings

`sectionMeta` sets the small label ("kicker") above each section title:

```js
sectionMeta: {
  projects: { kicker: "Selected work", title: "Projects" },
},
```

`navLinks` controls the navbar. Both live in `src/data/profile.js`.

---

## 10. Deploying

```bash
npm run deploy
```

Builds to `docs/` and pushes to the `gh-pages` branch. Your live site is
`https://hkg-2424.github.io/portfolio-website/`.

The `base: '/portfolio-website/'` path in `vite.config.js` must match your repo name — if you ever
rename the repository, update that too or all asset URLs will 404.