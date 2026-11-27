// ============================================================
//  ⭐ PORTFOLIO DATA SOURCE — Harshkumar Gupta ⭐
//  Updated with latest resume details (Dual Degree M.Tech CSE &
//  B.Tech Petroleum Engg, SLB Internship, VLM Thesis, SyncWave,
//  ISRO Challenge, LeetCode 1856 / 1,250+ solved).
// ============================================================

export const profile = {
  // ---------- BASICS ----------
  name: "Harshkumar Gupta",
  firstName: "Harshkumar",
  tagline: "Dual Degree M.Tech CSE & B.Tech at IIT (ISM) Dhanbad",
  heroIntro:
    "Petrotechnical Intern at SLB (Schlumberger), ISRO Challenge finalist, and M.Tech CSE researcher in Vision-Language Models at IIT (ISM) Dhanbad. Builder of real-time systems, scientific data pipelines, and scalable algorithms.",
  heroDescription:
    "Dual degree M.Tech CSE & B.Tech student at IIT (ISM) Dhanbad. Petrotechnical Intern at SLB, ISRO Challenge finalist, and competitive programmer with 1,250+ problems solved across LeetCode (1,856 peak), Codeforces, and CodeChef.",
  email: "harshkumargupta2424@gmail.com",
  phone: "+91-9892718815",
  admNo: "22JE0399",
  location: "Dhanbad, Jharkhand, India",
  resumeFile: `${import.meta.env.BASE_URL || '/'}Harshkumar_Gupta_Resume.pdf`,
  availability: "Open to internships & collaborations",
}

// ---------- ABOUT SECTION ----------
export const about = {
  paragraphs: [
    "Hi! I'm Harshkumar Gupta, a Dual Degree student at Indian Institute of Technology (Indian School of Mines) Dhanbad, pursuing an M.Tech in Computer Science & Engineering (7.96/10) and B.Tech in Petroleum Engineering (8.27/10) with a Minor in Financial Management.",
    "During my Petrotechnical Internship at SLB (Schlumberger), Navi Mumbai, I engineered an automated SOP discovery platform and catalogued metadata for 300+ tools and services across the A&I Hub, slashing document retrieval time by 95% (to under 5 minutes). For my M.Tech thesis, I am developing a Vision-Language Model (VLM) pipeline for handwritten and printed medical prescription extraction and structured dosage parsing.",
    "I thrive at the intersection of systems, data, and competitive problem solving. My team processed 7M+ Chandrayaan-2 CLASS XRF spectra for the ISRO Challenge at Inter IIT Tech Meet 13.0, and I've solved {{totalSolved}}+ algorithmic problems across LeetCode (1,856 peak rating), Codeforces (Pupil), and CodeChef (1,577).",
  ],
  highlights: [
    {
      icon: "cap",
      label: "Dual Degree · IIT (ISM) Dhanbad",
      detail: "M.Tech CSE (7.96) & B.Tech (8.27)",
    },
    {
      icon: "briefcase",
      label: "SLB Petrotechnical Intern",
      detail: "A&I Hub SOP Discovery · 95% Faster",
    },
    {
      icon: "sparkles",
      label: "M.Tech Thesis Research",
      detail: "VLM Prescription Extraction & OCR",
    },
    {
      icon: "rocket",
      label: "ISRO Challenge Finalist",
      detail: "Inter IIT Tech Meet 13.0 · 7M+ Spectra",
    },
    {
      icon: "code",
      label: "Competitive Programmer",
      detail: "1,250+ Solved · LeetCode 1,856 (Top 3%)",
    },
    {
      icon: "globe",
      label: "Leadership & Community",
      detail: "Web Head FIPI & Member ASTC Club",
    },
  ],
}

// ---------- SKILLS ----------
export const skillGroups = [
  {
    icon: "code",
    title: "Programming Languages",
    accent: "violet",
    skills: ["C", "C++", "Python", "JavaScript", "SQL"],
  },
  {
    icon: "globe",
    title: "Libraries & Frameworks",
    accent: "cyan",
    skills: ["React.js", "Node.js", "Express.js", "Pandas", "NumPy", "Tailwind CSS"],
  },
  {
    icon: "database",
    title: "Databases & DevOps",
    accent: "emerald",
    skills: ["PostgreSQL", "MongoDB", "Docker", "Git", "Cloudflare Workers"],
  },
  {
    icon: "brain",
    title: "Concepts & AI",
    accent: "amber",
    skills: [
      "Machine Learning",
      "Vision-Language Models (VLMs)",
      "RAG",
      "LLM Integration",
      "REST APIs",
      "Data Structures & Algorithms",
      "OOP & DBMS",
    ],
  },
  {
    icon: "sparkles",
    title: "AI Dev Tools",
    accent: "violet",
    skills: ["Claude Code", "Gemini-CLI", "Codex", "OpenCode", "Antigravity"],
  },
  {
    icon: "chart",
    title: "Scientific & Analytics Tools",
    accent: "cyan",
    skills: ["PyQGIS", "Astropy", "Power BI", "Excel", "WebRTC"],
  },
]

// ---------- SECTION HEADINGS ----------
export const sectionMeta = {
  about: { kicker: "Background & Research", title: "About Me" },
  skills: { kicker: "Technical Arsenal", title: "Skills & Technologies" },
  projects: { kicker: "Selected Work & Systems", title: "Featured Projects" },
  experience: { kicker: "Journey & Milestones", title: "Experience & Education" },
  achievements: { kicker: "Recognitions & Ratings", title: "Honors & Achievements" },
  "coding-profiles": { kicker: "Competitive Programming", title: "Coding Ratings & Stats" },
  contact: { kicker: "Get in Touch", title: "Let's Build Something" },
}

// ---------- PROJECTS ----------
export const projects = [
  {
    title: "Medical Prescription Extraction",
    subtitle: "M.Tech Thesis Research · IIT (ISM) Dhanbad",
    badge: "Thesis Research",
    description:
      "Developing an end-to-end Vision-Language Model (VLM) pipeline to parse complex handwritten and printed medical prescriptions. Extracts structured dosage entities, administration schedules, and accurately maps prescribed medicines into standard medical ontologies.",
    tech: ["Python", "Vision-Language Models (VLMs)", "OCR", "Deep Learning", "NLP"],
    github: "",
    live: "",
    year: "Aug 2026 — Present",
    note: "Ongoing M.Tech Thesis research",
  },
  {
    title: "SyncWave — Listen Together, In Sync",
    subtitle: "Distributed Audio Synchronization Platform",
    badge: "Real-Time System",
    description:
      "Real-time music synchronization platform enabling multiple users to control shared audio playback across devices with sub-100ms synchronization. Built server-authoritative playback using WebSockets, Cloudflare Durable Objects (SQLite + WebSocket hibernation), and clock drift estimation, while streaming audio peer-to-peer over WebRTC DataChannels.",
    tech: ["React.js", "WebRTC", "Cloudflare Workers", "Durable Objects", "WebSockets"],
    github: "https://github.com/hkg-2424/SyncWave",
    live: "https://syncwave.syncwave.workers.dev/",
    year: "Sep 2026",
  },
  {
    title: "Inter IIT Tech Meet 13.0 — ISRO Challenge",
    subtitle: "Lunar Mapping Challenge · Chandrayaan-2 CLASS Sensor",
    badge: "ISRO Finalist",
    description:
      "Analyzed 7M+ Chandrayaan-2 CLASS XRF spectra (2019–2024) to estimate elemental distributions across the lunar surface. Filtered solar-activity and background-affected observations across overlapping lunar coordinates, generating elemental-abundance maps and spatial density visualizations.",
    tech: ["Python", "Pandas", "NumPy", "PyQGIS", "Astropy"],
    github: "https://github.com/hkg-2424/Lunar-Mapping-Challenge-ISRO-Team-53",
    live: "",
    year: "Dec 2024",
  },
  {
    title: "Automated SOP Discovery Platform",
    subtitle: "Petrotechnical Internship — SLB (Schlumberger)",
    badge: "Enterprise Platform",
    description:
      "Engineered an automated SOP discovery platform and catalogued structured metadata for 300+ tools and services across the SLB A&I Hub. Slashed document retrieval time by 95% (down to under 5 minutes), streamlining daily engineering workflows across teams.",
    tech: ["Python", "Power BI", "Excel", "Data Architecture"],
    github: "",
    live: "",
    year: "May — Jun 2026",
    note: "Internal platform built at SLB Navi Mumbai",
  },
  {
    title: "Full-Stack Task Management Platform",
    subtitle: "Authenticated Productivity Application",
    badge: "Full-Stack Web",
    description:
      "Designed and deployed a responsive task management platform with secure JWT authentication, persistent RESTful CRUD APIs, stateful filtering, and a sleek React.js interface.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "REST API"],
    github: "https://github.com/hkg-2424/todo-app",
    live: "https://todo-app-client-985t.onrender.com/",
    year: "Aug 2026",
  },
]

// ---------- EXPERIENCE / EDUCATION TIMELINE ----------
export const timeline = [
  {
    year: "Aug 2026 — Present",
    title: "M.Tech Thesis: Medical Prescription Extraction",
    subtitle: "IIT (ISM) Dhanbad · Research",
    description:
      "Developing a Vision-Language Model (VLM) pipeline for handwriting recognition, medicine identification, and dosage parsing from medical prescriptions.",
    type: "Research",
  },
  {
    year: "May 2026 — June 2026",
    title: "Petrotechnical Intern",
    subtitle: "SLB (Schlumberger) — Navi Mumbai",
    description:
      "Engineered an automated SOP discovery platform and structured metadata for 300+ tools and services across the A&I Hub, reducing search time by 95% (to under 5 minutes).",
    type: "Experience",
  },
  {
    year: "2022 — Expected May 2027",
    title: "Dual Degree: M.Tech (CSE) & B.Tech (Petroleum)",
    subtitle: "IIT (ISM) Dhanbad · M.Tech CGPA 7.96 / B.Tech CGPA 8.27",
    description:
      "Dual Degree program with Computer Science & Engineering (Algorithms, ML, Systems) and Petroleum Engineering, plus a Minor in Financial Management.",
    type: "Education",
  },
  {
    year: "Jan 2026",
    title: "Supervised Machine Learning: Regression and Classification",
    subtitle: "DeepLearning.AI & Stanford Online (Coursera)",
    description:
      "Rigorous certification covering linear/logistic regression, cost functions, gradient descent, regularization, neural networks, and model evaluation metrics.",
    type: "Certification",
  },
  {
    year: "Dec 2024",
    title: "Inter IIT Tech Meet 13.0 — ISRO High Prep Problem Statement",
    subtitle: "ISRO Lunar Mapping Challenge",
    description:
      "Represented IIT (ISM) Dhanbad. Filtered and calibrated 7M+ Chandrayaan-2 CLASS XRF spectral readings to generate elemental spatial abundance maps.",
    type: "Achievement",
  },
  {
    year: "Tenure",
    title: "Web Head & Leadership Engagements",
    subtitle: "FIPI Student Chapter & ASTC Club, IIT (ISM) Dhanbad",
    description:
      "Led web engineering initiatives for the Federation of Indian Petroleum Industry (FIPI) Student Chapter and active member of Aeronautics and Space Technology Club (ASTC).",
    type: "Leadership",
  },
]

// ---------- ACHIEVEMENTS & HONORS ----------
export const achievements = [
  {
    title: "Supervised Machine Learning Certification",
    issuer: "Stanford Online & DeepLearning.AI",
    date: "Jan 2026",
    detail: "Mastered linear/logistic regression, gradient descent, regularized loss, and model evaluation techniques.",
    badge: "Stanford / DeepLearning.AI",
    icon: "cert",
  },
  {
    title: "ISRO High Prep Challenge Finalist",
    issuer: "Inter IIT Tech Meet 13.0",
    date: "Dec 2024",
    detail: "Processed 7M+ Chandrayaan-2 CLASS XRF spectra to produce lunar surface elemental abundance density maps.",
    badge: "ISRO Challenge",
    icon: "rocket",
  },
  {
    title: "Competitive Programming Excellence",
    issuer: "LeetCode · Codeforces · CodeChef",
    date: "Ongoing",
    detail: "Rank 388 in LeetCode Weekly 462 (Peak 1,856), Codeforces Pupil (Rank 1,028 in Rd 1090 Div 4), CodeChef 1,577 (Global Rank 179).",
    badge: "Top 3% Globally",
    icon: "award",
  },
]

// ---------- COMPETITIVE CODING PROFILES ----------
export const codingProfiles = [
  {
    key: "leetcode",
    platform: "LeetCode",
    icon: "LC",
    handle: "explorer2424",
    peakRating: 1856,
    peakRank: "Rank 388 (Contest 462)",
    solved: 800,
    barScale: 2000,
    url: "https://leetcode.com/u/explorer2424/",
    badge: "Top 3% / Rating 1,856",
  },
  {
    key: "codeforces",
    platform: "Codeforces",
    icon: "CF",
    handle: "explorer2424",
    peakRating: 1253,
    peakRank: "pupil (Rank 1,028)",
    solved: 200,
    barScale: 1500,
    url: "https://codeforces.com/profile/explorer2424",
    badge: "Pupil / Div. 4 Rank 1,028",
  },
  {
    key: "codechef",
    platform: "CodeChef",
    icon: "CC",
    handle: "hkg_2424",
    peakRating: 1577,
    peakRank: "Global Rank 179 (Starters 145)",
    solved: 250,
    barScale: 2000,
    url: "https://www.codechef.com/users/hkg_2424",
    badge: "3-Star / Global Rank 179",
  },
]

// ---------- SCROLL BACKDROP ----------
export const backdropScenes = [
  { id: "home", theme: "scene-home" },
  { id: "about", theme: "scene-about" },
  { id: "skills", theme: "scene-skills" },
  { id: "projects", theme: "scene-projects" },
  { id: "experience", theme: "scene-experience" },
  { id: "achievements", theme: "scene-achievements" },
  { id: "coding-profiles", theme: "scene-coding" },
  { id: "contact", theme: "scene-contact" },
]

// ---------- SOCIAL LINKS ----------
export const socials = [
  { platform: "LinkedIn", url: "https://www.linkedin.com/in/harshkumar-gupta-98b452250/" },
  { platform: "GitHub", url: "https://github.com/hkg-2424" },
  { platform: "Email", url: "mailto:harshkumargupta2424@gmail.com" },
]

// ---------- CONTACT COPY ----------
export const contact = {
  text: "I am actively seeking software engineering internships, research fellowships, and full-stack/ML collaborations. Whether you want to talk about distributed systems, VLMs, or competitive programming, feel free to reach out!",
}

// ---------- NAVBAR LINKS ----------
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "CP Stats", href: "#coding-profiles" },
  { label: "Contact", href: "#contact" },
]
