/** Skill groups rendered in the Skills section. Edit freely. */

export type SkillGroup = {
  title: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend",
    skills: [
      "Node.js",
      "TypeScript",
      "Express",
      "REST APIs",
      "Background jobs & retries",
      "Zod",
      "WhatsApp Cloud API",
    ],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "SQL Server", "Supabase", "Prisma", "Data modeling"],
  },
  {
    title: "Frontend",
    skills: [
      "React",
      "Next.js (App Router)",
      "React Native",
      "Tailwind CSS",
      "HTML & CSS",
    ],
  },
  {
    title: "AI-assisted development",
    skills: ["Claude Code", "Agentic workflows", "AI-assisted development"],
  },
  {
    title: "Tools",
    skills: ["Git & GitHub", "Vercel", "Railway", "Cloudflare R2", "CI/CD", "Linux"],
  },
];
