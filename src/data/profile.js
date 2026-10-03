// ============================================================
//  ⭐ EDIT THIS FILE to update your portfolio content ⭐
//  Every section of the website reads its data from here.
//  See CUSTOMIZING.md in the project root for full instructions.
//
//  MOST-USED SPOTS (search for these):
//   1. `projects`       → add a new project object at the TOP of the array
//   2. `codingProfiles` → update the saved CP numbers after every contest
//   3. `timeline`       → add a new internship / achievement
//   4. `profile`        → name, tagline, email, links
//
//  ⚡ `codingProfiles` is MERGED with live API data at runtime
//  (Codeforces only — see src/lib/cpStats.js). The numbers you
//  write below are the fallback that shows if the fetch fails.
// ============================================================

export const profile = {
  // ---------- BASICS ----------
  name: "Harshkumar Gupta",
  firstName: "Harshkumar",
  tagline: "Competitive Programmer at IIT (ISM) Dhanbad",
  heroIntro:
    "Petrotechnical intern at SLB and ISRO Challenge finalist. I enjoy building things that scale — real-time web apps, data pipelines and developer tooling.",
  heroDescription:
    "Competitive Programmer and student at IIT (ISM) Dhanbad. Petrotechnical Intern at SLB, ISRO Challenge finalist, and builder of real-time web platforms and data tools.",
  email: "harshkumargupta2424@gmail.com",
  location: "Dhanbad, Jharkhand, India",
  resumeFile: `${import.meta.env.BASE_URL || '/'}resume.pdf`,
  availability: "Open to internships & collaborations",
}

// ---------- ABOUT SECTION ----------
// The `{{totalSolved}}` token is replaced at runtime with the live
// problems-solved count from `codingProfiles` (see About.jsx).
export const about = {
  paragraphs: [
    "Hi! I'm Harshkumar Gupta, a student at IIT (ISM) Dhanbad, where I study Computer Science and Engineering. I did my Bachelor of Technology in Petroleum Engineering (Minor in Financial Management) from the same institute.",
    "I recently completed a Petrotechnical Internship at SLB (Schlumberger), Navi Mumbai, where I built an automated SOP discovery platform that cut document retrieval time by 95% and catalogued metadata for 300+ tools and services across the A&I Hub. I am equally passionate about full-stack web development and scientific data processing — 7M+ Chandrayaan-2 CLASS XRF spectra were processed by our team for the ISRO Challenge at Inter IIT Tech Meet 13.0.",
    "Competitive programming runs alongside all of it, with {{totalSolved}}+ problems solved across LeetCode, Codeforces and CodeChef. Outside of that I was the Web Head of the FIPI Student Chapter and a member of the Astronomy Club at IIT (ISM) Dhanbad.",
  ],
  // Small fact cards shown under the bio — edit freely.
  highlights: [
    { icon: "cap", label: "Student at IIT (ISM)", detail: "Computer Science & Engineering" },
    { icon: "briefcase", label: "SLB Intern", detail: "Petrotechnical · Navi Mumbai" },
    { icon: "rocket", label: "ISRO Challenge", detail: "Inter IIT Tech Meet 13.0" },
    { icon: "code", label: "Competitive Programmer", detail: "LeetCode · Codeforces · CodeChef" },
  ],
}

// ---------- SKILLS ----------
// `icon` must be a key from src/components/Icons.jsx.
// `accent` picks the badge color theme.
export const skillGroups = [
  {
    icon: "code",
    title: "Programming Languages",
    accent: "violet",
    skills: ["C", "C++", "Python", "JavaScript", "SQL"],
  },
  {
    icon: "globe",
    title: "Frameworks & Web",
    accent: "cyan",
    skills: ["React.js", "Node.js", "Express.js", "Tailwind CSS", "RESTful APIs", "HTML/CSS"],
  },
  {
    icon: "chart",
    title: "Data Science & ML",
    accent: "amber",
    skills: ["Pandas", "NumPy", "scikit-learn", "TensorFlow", "PyQGIS", "Astropy", "Power BI"],
  },
  {
    icon: "database",
    title: "Databases & Tools",
    accent: "emerald",
    skills: ["MongoDB", "MySQL", "Git", "GitHub", "Postman"],
  },
  {
    icon: "sparkles",
    title: "AI Dev Tools",
    accent: "violet",
    skills: ["Antigravity", "Claude Code", "Codex", "Gemini-CLI", "OpenCode"],
  },
  {
    icon: "brain",
    title: "Core CS Concepts",
    accent: "cyan",
    skills: ["Data Structures & Algorithms", "OOP", "DBMS", "Web Development", "Optimization Theory"],
  },
]

// ---------- SECTION HEADINGS ----------
// Kicker = small label above each section title.
export const sectionMeta = {
  about: { kicker: "Background", title: "About Me" },
  skills: { kicker: "Toolkit", title: "Skills" },
  projects: { kicker: "Selected work", title: "Projects" },
  experience: { kicker: "Journey", title: "Experience & Education" },
  "coding-profiles": { kicker: "Competitive programming", title: "Platform Ratings" },
  contact: { kicker: "Contact", title: "Let's Build Something" },
}

// ---------- PROJECTS ----------
// Cards are numbered automatically in the order they appear here.
// Leave `github` / `live` as "" when there is no link (e.g. internal work).
// ➕ To add a project: copy a block, paste it at the TOP of this array, edit.
export const projects = [
  {
    title: "Automated SOP Discovery Platform",
    subtitle: "Petrotechnical Internship — SLB (Schlumberger)",
    description:
      "Internal platform that makes thousands of standard operating procedures searchable in one place. Cut document retrieval time by 95% (under 5 minutes) and catalogued metadata for 300+ tools and services across the A&I Hub.",
    tech: ["Python", "Power BI", "Excel", "Data Analysis"],
    github: "",
    live: "",
    year: "May — Jun 2026",
    note: "Internal SLB project — details available on request",
  },
  {
    title: "SyncWave — Listen Together, In Sync",
    description:
      "Real-time app for listening to the same audio together in near-perfect sync. A server-authoritative timeline runs on Cloudflare Workers and Durable Objects (SQLite + WebSocket Hibernation), with NTP-style clock offset estimation and multi-tier drift correction. Audio files are transferred peer-to-peer over WebRTC DataChannels in 64 KB chunks with SHA-256 verification, so the media never touches the server.",
    tech: ["React.js", "Node.js", "WebRTC", "Cloudflare Workers", "Durable Objects", "WebSockets"],
    github: "https://github.com/hkg-2424/SyncWave",
    live: "https://syncwave.syncwave.workers.dev/",
    year: "2026",
  },
  {
    title: "Inter IIT Tech Meet 13.0 — ISRO Challenge",
    subtitle: "Lunar Mapping Challenge",
    description:
      "Processed 7M+ Chandrayaan-2 CLASS XRF spectra (2019–2024) to estimate lunar surface elemental distributions. Filtered solar-activity and background-affected data across overlapping lunar coordinates to generate elemental-abundance maps and density visualizations.",
    tech: ["Python", "Pandas", "NumPy", "PyQGIS", "Astropy"],
    github: "https://github.com/hkg-2424/Lunar-Mapping-Challenge-ISRO-Team-53",
    live: "",
    year: "Dec 2024",
  },
  {
    title: "Full-Stack Todo Application",
    description:
      "Developed and deployed a responsive full-stack task management application with secure user authentication, persistent RESTful APIs, and a clean React.js frontend interface.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "REST API"],
    github: "https://github.com/hkg-2424/todo-app",
    live: "https://todo-app-client-985t.onrender.com/",
    year: "Aug 2026",
  },
]

// ---------- EXPERIENCE / EDUCATION TIMELINE ----------
// `type` controls the badge color: Experience | Education | Achievement | Leadership
export const timeline = [
  {
    year: "Expected May 2027",
    title: "Master of Technology (M.Tech) in Computer Science & Engineering",
    subtitle: "IIT (ISM) Dhanbad · CGPA 7.96 / 10.00",
    description:
      "Advanced coursework in algorithms, software engineering and systems, alongside research work in data processing and machine learning.",
    type: "Education",
  },
  {
    year: "May 2026 — June 2026",
    title: "Petrotechnical Intern",
    subtitle: "SLB (Schlumberger) — Navi Mumbai",
    description:
      "Developed an automated SOP discovery platform reducing document search time by 95% (under 5 minutes). Catalogued metadata for 300+ tools and services across the A&I Hub.",
    type: "Experience",
  },
  {
    year: "May 2026",
    title: "Bachelor of Technology (B.Tech) in Petroleum Engineering",
    subtitle: "IIT (ISM) Dhanbad",
    description:
      "Completed degree with a Minor in Financial Management. Served as Web Head of the FIPI Student Chapter.",
    type: "Education",
  },
  {
    year: "Dec 2024",
    title: "Inter IIT Tech Meet 13.0 — ISRO High Prep Challenge",
    subtitle: "Participant & Researcher",
    description:
      "Analyzed 7M+ lunar XRF spectra from the Chandrayaan-2 CLASS sensor and produced spatial elemental abundance maps for the Lunar Mapping Challenge.",
    type: "Achievement",
  },
  {
    year: "Campus tenure",
    title: "Web Head, FIPI Student Chapter",
    subtitle: "FIPI Student Chapter & Astronomy Club, IIT (ISM) Dhanbad",
    description:
      "Ran the chapter's web presence and development work, and was a member of the Astronomy Club.",
    type: "Leadership",
  },
]

// ---------- COMPETITIVE CODING PROFILES ----------
// ⚡ These numbers are the OFFLINE FALLBACK. At runtime the site
// tries the platform API first (Codeforces only, see src/lib/cpStats.js)
// and swaps in live values when the fetch succeeds.
//
//   key        → which fetcher to use ("codeforces" …)
//   handle     → username on that platform
//   peakRating → HIGHEST rating ever reached (never the current one)
//   peakRank   → best (lowest) rank achieved, or null to hide ranks
//   solved     → problems solved; Codeforces is counted exactly
//   barScale   → rating that fills the progress bar (max ~2000)
//
// 🛑 If you ever set a rank here, make sure it is your BEST one.
export const codingProfiles = [
  {
    key: "leetcode",
    platform: "LeetCode",
    icon: "LC",
    handle: "explorer2424",
    peakRating: 1800,
    peakRank: null,
    solved: 600,
    barScale: 2000,
    url: "https://leetcode.com/u/explorer2424/",
  },
  {
    key: "codeforces",
    platform: "Codeforces",
    icon: "CF",
    handle: "explorer2424",
    peakRating: 1253,
    peakRank: "pupil",
    solved: 200,
    barScale: 1500,
    url: "https://codeforces.com/profile/explorer2424",
  },
  {
    key: "codechef",
    platform: "CodeChef",
    icon: "CC",
    handle: "hkg_2424",
    peakRating: 1577,
    peakRank: null,
    solved: 250,
    barScale: 2000,
    url: "https://www.codechef.com/users/hkg_2424",
  },
]

// ---------- SCROLL BACKDROP ----------
// One fixed background "scene" per section. As you scroll, the two
// scenes nearest the viewport cross-fade (opacity only, no movement)
// so the background reads like a video. Order must match the order
// the sections appear in the page.
export const backdropScenes = [
  { id: "home", theme: "scene-home" },
  { id: "about", theme: "scene-about" },
  { id: "skills", theme: "scene-skills" },
  { id: "projects", theme: "scene-projects" },
  { id: "experience", theme: "scene-experience" },
  { id: "coding-profiles", theme: "scene-coding" },
  { id: "contact", theme: "scene-contact" },
]

// ---------- SOCIAL LINKS ----------
// Order matters: the first entry becomes the primary button in
// the Contact section.
export const socials = [
  { platform: "LinkedIn", url: "https://www.linkedin.com/in/harshkumar-gupta-98b452250/" },
  { platform: "GitHub", url: "https://github.com/hkg-2424" },
  { platform: "Email", url: "mailto:harshkumargupta2424@gmail.com" },
]

// ---------- CONTACT COPY ----------
export const contact = {
  text: "I'm currently open to software internships, full-stack collaboration, and machine learning / AI roles. The fastest way to reach me is LinkedIn.",
}

// ---------- NAVBAR LINKS ----------
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Coding Profiles", href: "#coding-profiles" },
  { label: "Contact", href: "#contact" },
]