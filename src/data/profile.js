// ============================================================
//  ⭐ EDIT THIS FILE to update your portfolio content ⭐
//  Every section of the website reads its data from here.
//  See CUSTOMIZING.md in the project root for full instructions.
// ============================================================

export const profile = {
  // ---------- BASICS ----------
  name: "Harshkumar Gupta",
  tagline: "Software Engineer & M.Tech CSE Student at IIT (ISM) Dhanbad",
  heroDescription:
    "M.Tech in Computer Science & Engineering and B.Tech in Petroleum Engineering at IIT (ISM) Dhanbad. Petrotechnical Intern at SLB, ISRO High Prep Challenge finalist, and Competitive Programmer with 1,050+ competitive programming problems solved.",
  email: "harshkumargupta2424@gmail.com",
  location: "Dhanbad, Jharkhand, India",
  resumeFile: `${import.meta.env.BASE_URL || '/'}resume.pdf`,
}

// ---------- ABOUT SECTION ----------
export const about = {
  paragraphs: [
    "Hi! I'm Harshkumar Gupta, a Master of Technology student in Computer Science and Engineering (GPA: 7.96/10.00) and Bachelor of Technology graduate in Petroleum Engineering (GPA: 8.27/10.00, Minor in Financial Management) from the Indian Institute of Technology (Indian School of Mines), Dhanbad.",
    "I recently completed a Petrotechnical Internship at SLB (Schlumberger), Navi Mumbai, where I developed an automated SOP discovery platform that reduced document retrieval time by 95% (under 5 minutes) and cataloged metadata for 300+ tools and services across the A&I Hub. I am also deeply passionate about full-stack web development, scientific data processing (processed 7M+ Chandrayaan-2 CLASS XRF spectra for the ISRO Challenge at Inter IIT Tech Meet 13.0), and modern AI coding tools.",
    "Active in competitive programming with 1,050+ total problems solved across LeetCode (Rating 1,755), CodeChef (Rating 1,577), and Codeforces (Pupil). I also serve as the Web Head for the FIPI Student Chapter and am a member of the Astronomy & Research Club (ARKA) at IIT (ISM) Dhanbad.",
  ],
}

// ---------- SKILLS ----------
export const skillGroups = [
  {
    title: "Programming Languages",
    skills: ["C", "C++", "Python", "JavaScript", "SQL"],
  },
  {
    title: "Frameworks & Web Development",
    skills: ["React.js", "Node.js", "Express.js", "Tailwind CSS", "RESTful APIs", "HTML/CSS"],
  },
  {
    title: "Data Science & Analysis",
    skills: ["Pandas", "NumPy", "PyQGIS", "Astropy", "Power BI", "Excel"],
  },
  {
    title: "Databases & Tools",
    skills: ["MongoDB", "MySQL", "Git", "GitHub"],
  },
  {
    title: "AI Tools & Dev Environment",
    skills: ["Antigravity", "Claude Code", "Codex", "Gemini-CLI", "OpenCode"],
  },
  {
    title: "Core CS Concepts",
    skills: ["Data Structures & Algorithms", "OOP", "DBMS", "Optimization Theory", "Web Development"],
  },
]

// ---------- PROJECTS ----------
export const projects = [
  {
    title: "Inter IIT Tech Meet 13.0 (ISRO Challenge)",
    description:
      "Processed 7M+ Chandrayaan-2 CLASS XRF spectra (2019–2024) to estimate lunar surface elemental distributions. Filtered solar-activity & background-affected data across overlapping lunar coordinates to generate elemental-abundance maps & density visualizations.",
    tech: ["Python", "Pandas", "NumPy", "PyQGIS", "Astropy"],
    github: "https://github.com/hkg-2424/Lunar-Mapping-Challenge-ISRO-Team-53",
    live: "",
  },
  {
    title: "Full-Stack Todo Application",
    description:
      "Developed and deployed a responsive full-stack task management application with secure user authentication, persistent RESTful APIs, and a clean React.js frontend interface.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "REST API"],
    github: "https://github.com/hkg-2424/todo-app",
    live: "https://todo-app-client-985t.onrender.com/",
  },
  {
    title: "Automated SOP Discovery Platform (SLB Internship)",
    description:
      "Built an internal automated SOP discovery platform for SLB (Schlumberger) Navi Mumbai, reducing retrieval time by 95% (under 5 mins) and organizing metadata for 300+ tools & services across the A&I Hub.",
    tech: ["Python", "Power BI", "Excel", "SLB Intranet"],
    github: "",
    live: "",
  },
]

// ---------- EXPERIENCE / EDUCATION TIMELINE ----------
export const timeline = [
  {
    year: "May 2026 — June 2026",
    title: "Petrotechnical Intern",
    subtitle: "SLB (Schlumberger) — Navi Mumbai",
    description:
      "Developed an automated SOP discovery platform reducing document search time by 95%. Cataloged metadata for 300+ tools and services across the A&I Hub.",
    type: "Experience",
  },
  {
    year: "Expected May 2027",
    title: "Master of Technology (M.Tech) in Computer Science & Engineering",
    subtitle: "IIT (ISM) Dhanbad (GPA: 7.96 / 10.00)",
    description:
      "Specializing in Computer Science and Engineering with advanced coursework in algorithms, software engineering, and systems.",
    type: "Education",
  },
  {
    year: "May 2026",
    title: "Bachelor of Technology (B.Tech) in Petroleum Engineering",
    subtitle: "IIT (ISM) Dhanbad (GPA: 8.27 / 10.00)",
    description:
      "Completed degree with a Minor in Financial Management. Active leadership role as Web Head of FIPI Student Chapter.",
    type: "Education",
  },
  {
    year: "Dec 2024",
    title: "Inter IIT Tech Meet 13.0 — ISRO High Prep Challenge",
    subtitle: "Participant & Researcher",
    description:
      "Analyzed lunar XRF spectra from Chandrayaan-2 CLASS sensor and produced spatial elemental abundance maps.",
    type: "Achievement",
  },
  {
    year: "Leadership & Extra-Curriculars",
    title: "Web Head & Club Member",
    subtitle: "FIPI Student Chapter & Aeronautics and Space Technology   Club (ARKA), IIT(ISM) Dhanbad",
    description:
      "Leading web development initiatives for FIPI Student Chapter and active member of Aeronautics and Space Technology Club (ARKA).",
    type: "Leadership",
  },
]

// ---------- COMPETITIVE CODING PROFILES ----------
export const codingProfiles = [
  {
    platform: "LeetCode",
    icon: "LC",
    handle: "Rating: 1,755 (Rank 3,154)",
    stat: "600+ Problems Solved",
    url: "https://leetcode.com/u/explorer2424/",
  },
  {
    platform: "Codeforces",
    icon: "CF",
    handle: "Pupil (Rank 1028 Div. 4)",
    stat: "200+ Problems Solved",
    url: "https://codeforces.com/profile/explorer2424",
  },
  {
    platform: "CodeChef",
    icon: "CC",
    handle: "Rating: 1,577 (Global Rank 179)",
    stat: "250+ Problems Solved",
    url: "https://www.codechef.com/users/hkg_2424",
  },
]

// ---------- SOCIAL LINKS ----------
export const socials = [
  { platform: "GitHub", url: "https://github.com/hkg-2424" },
  { platform: "LinkedIn", url: "https://www.linkedin.com/in/harshkumar-gupta-98b452250/" },
  { platform: "Email", url: "mailto:harshkumargupta2424@gmail.com" },
]

// ---------- NAVBAR LINKS ----------
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Coding Profiles", href: "#coding-profiles" },
  { label: "Contact", href: "#contact" },
]


