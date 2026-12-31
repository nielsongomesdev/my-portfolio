export const site = {
  name: "Nielson Gomes",
  legalName: "Nielson da Silva Gomes",
  url: "https://portfolio-nielson.vercel.app",
  email: "nielsongomes16@gmail.com",
  github: "https://github.com/nielsongomesdev",
  linkedin: "https://linkedin.com/in/nielsongomesdev",
  certificates: "https://www.linkedin.com/in/nielsongomesdev/details/certifications/",
  awsCredential: "https://www.credly.com/badges/c75cf850-8b7f-4a50-8167-9d8688174f1c/public_url",
  cv: "/curriculo.pdf",
  city: "João Pessoa",
  region: "PB",
  country: "BR",
  employer: "Bloco Construções",
  almaMater: "Centro Universitário de João Pessoa (Unipê)",
} as const;

export type SkillGroupKey = "languages" | "frontend" | "backend" | "quality" | "tools";

export const skillGroups: { key: SkillGroupKey; items: string[] }[] = [
  { key: "languages", items: ["TypeScript", "JavaScript", "SQL", "HTML", "CSS"] },
  { key: "frontend", items: ["React", "Next.js", "Vue", "Tailwind CSS", "PWA", "Radix UI", "React Hook Form", "Zod", "Figma"] },
  {
    key: "backend",
    items: [
      "Node.js",
      "REST APIs",
      "Express",
      "Fastify",
      "Prisma",
      "PostgreSQL",
      "Supabase",
      "MongoDB",
      "Row Level Security",
      "Auth & permissions",
      "LLMs",
    ],
  },
  { key: "quality", items: ["Layered architecture", "Clean Code", "Testing", "Vitest", "OpenAPI"] },
  { key: "tools", items: ["Git", "GitHub", "GitLab", "Docker", "n8n", "RPA", "Scrum", "Trello"] },
];
