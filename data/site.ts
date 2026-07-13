/**
 * Global site data: identity, links and navigation.
 * Edit this file to update contact info everywhere at once.
 */

export const site = {
  name: "Tobías Pazos",
  headline:
    "Full-stack developer. I build production systems — legacy integrations, distributed workflows, and AI-assisted development.",
  subline:
    "Currently at Sheltr (construction-tech); freelancing since 2024 for clients across fintech, retail and real estate.",
  description:
    "Portfolio of Tobías Pazos, full-stack developer. Production systems — legacy integrations, distributed workflows, and AI-assisted development. TypeScript, Node.js, Next.js, React, PostgreSQL.",
  // Used for canonical URLs and OpenGraph. Update after deploying to Vercel.
  url: "https://tobiaspazos.vercel.app",
  email: "t.pazos.carbonell@gmail.com",
  github: "https://github.com/tobi379",
  linkedin: "https://www.linkedin.com/in/tobias-pazos",
  // Drop your CV at /public/cv.pdf (a placeholder ships with the repo).
  cv: "/cv.pdf",
} as const;

export const nav = [
  { label: "Selected Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;
