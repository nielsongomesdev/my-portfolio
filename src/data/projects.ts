export type ProjectKey =
  | "readex"
  | "techstation"
  | "mfrp"
  | "githubSearch"
  | "psybookings"
  | "techstationApi"
  | "monitorAns"
  | "projetoFilmes";

export type ProjectType = "product" | "test" | "landing" | "api" | "academic";

export type ProjectTier = "featured" | "secondary" | "compact";

export type ProjectImage = { src: string; width: number; height: number };

export type ProjectShot = ProjectImage & { key: string };

export type DemoAccount = { role: "manager" | "employee"; username: string; password: string };

export type Project = {
  key: ProjectKey;
  type: ProjectType;
  tier: ProjectTier;
  techs: string[];
  highlights: number;
  liveUrl?: string;
  githubUrl?: string;
  apiGithubUrl?: string;
  image?: ProjectImage;
  gallery?: ProjectShot[];
  demoAccess?: DemoAccount[];
};

export const projects: Project[] = [
  {
    key: "readex",
    type: "product",
    tier: "featured",
    techs: [
      "Vue 3",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "PWA",
      "Node.js",
      "Fastify",
      "Prisma",
      "PostgreSQL",
      "Google Gemini",
      "Vitest",
    ],
    highlights: 4,
    liveUrl: "https://readex-app.vercel.app/",
    githubUrl: "https://github.com/nielsongomesdev/Readex-app",
    image: { src: "/readex.png", width: 1600, height: 743 },
    gallery: [
      { key: "shelf", src: "/readex-estante.png", width: 1568, height: 725 },
      { key: "reader", src: "/readex-leitor.png", width: 1568, height: 725 },
      { key: "mobileLight", src: "/readex-mobile-claro.png", width: 1600, height: 744 },
      { key: "mobileDark", src: "/readex-mobile-escuro.png", width: 1600, height: 744 },
    ],
  },
  {
    key: "techstation",
    type: "product",
    tier: "featured",
    techs: [
      "React 19",
      "TypeScript",
      "Vite",
      "TanStack Router",
      "Tailwind CSS v4",
      "React Hook Form",
      "Zod",
      "Fastify",
      "Prisma",
      "PostgreSQL",
    ],
    highlights: 4,
    liveUrl: "https://techstation-ecommerce.vercel.app/",
    githubUrl: "https://github.com/nielsongomesdev/techstation-ecommerce",
    apiGithubUrl: "https://github.com/nielsongomesdev/techstation-api",
    image: { src: "/techstation.png", width: 1599, height: 744 },
    gallery: [
      { key: "home", src: "/techstation-inicio.png", width: 1599, height: 744 },
      { key: "product", src: "/techstation-produto.png", width: 1599, height: 744 },
      { key: "cart", src: "/techstation-carrinho.png", width: 1599, height: 744 },
      { key: "mobile", src: "/techstation-mobile.png", width: 1600, height: 744 },
    ],
  },
  {
    key: "mfrp",
    type: "product",
    tier: "featured",
    techs: ["Next.js", "React", "TypeScript", "Radix UI", "MongoDB", "Resend"],
    highlights: 3,
    liveUrl: "https://mfrp-ten.vercel.app/login",
    demoAccess: [
      { role: "manager", username: "admin", password: "Admin@teste1" },
      { role: "employee", username: "Robson", password: "Caixa@teste0" },
    ],
    image: { src: "/mfrp.png", width: 1568, height: 729 },
    gallery: [
      { key: "recipes", src: "/mfrp-receitas.png", width: 1568, height: 729 },
      { key: "cashier", src: "/mfrp-caixa.png", width: 1568, height: 729 },
      { key: "stock", src: "/mfrp-estoque.png", width: 1568, height: 729 },
      { key: "mobile", src: "/mfrp-mobile.png", width: 1600, height: 744 },
    ],
  },
  {
    key: "githubSearch",
    type: "test",
    tier: "secondary",
    techs: ["React 19", "TypeScript", "Chakra UI", "React Router", "i18next", "Zod", "Axios", "Vite"],
    highlights: 3,
    liveUrl: "https://github-search-test-three.vercel.app/",
    githubUrl: "https://github.com/nielsongomesdev/github-search-test",
    image: { src: "/github-search.png", width: 1349, height: 623 },
  },
  {
    key: "psybookings",
    type: "landing",
    tier: "secondary",
    techs: ["HTML5", "CSS3", "JavaScript"],
    highlights: 3,
    liveUrl: "https://sm-psybookings.com/",
    githubUrl: "https://github.com/nielsongomesdev/SM-PsyBookings",
    image: { src: "/psybookings.jpg", width: 1440, height: 590 },
  },
  {
    key: "techstationApi",
    type: "api",
    tier: "compact",
    techs: ["Node.js", "TypeScript", "Fastify", "Prisma", "PostgreSQL", "JWT", "Zod", "OpenAPI", "Vitest"],
    highlights: 0,
    githubUrl: "https://github.com/nielsongomesdev/techstation-api",
  },
  {
    key: "monitorAns",
    type: "test",
    tier: "compact",
    techs: ["Java 17", "Spring Boot", "Vue 3", "MySQL", "JUnit 5"],
    highlights: 0,
    githubUrl: "https://github.com/nielsongomesdev/monitor-ans-teste-tecnico",
  },
  {
    key: "projetoFilmes",
    type: "academic",
    tier: "compact",
    techs: ["React", "Vite", "TypeScript", "Express", "Prisma", "SQLite"],
    highlights: 0,
    liveUrl: "https://projeto-filmes-web.vercel.app",
    githubUrl: "https://github.com/nielsongomesdev/projeto-filmes-web",
  },
];

export const featuredProjects = projects.filter((p) => p.tier === "featured");
export const secondaryProjects = projects.filter((p) => p.tier === "secondary");
export const compactProjects = projects.filter((p) => p.tier === "compact");
