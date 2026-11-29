export type Lang = "en" | "es";

export const LINKS = {
  github: "https://github.com/manuel20051208",
  linkedin: "https://www.linkedin.com/in/manuel-ramos-26065723b",
  source: "https://github.com/manuel20051208/portfolio",
};

export const CONTACT = {
  email: "manuelramos09544@gmail.com",
  phone: "573023600592",
  phoneLabel: "+57 302 360 0592",
};

export const STACK: [string, string][] = [
  ["java", "Java"], ["spring", "Spring Boot"], ["hibernate", "JPA"], ["postgres", "PostgreSQL"],
  ["docker", "Docker"], ["aws", "AWS EC2"], ["githubactions", "GitHub Actions"], ["nginx", "Nginx"],
  ["linux", "Linux"], ["git", "Git"], ["nextjs", "Next.js"], ["react", "React"], ["ts", "TypeScript"],
];

export type Project = {
  id: string;
  name: string;
  what: { en: string; es: string };
  points: { en: string[]; es: string[] };
  tags: string;
  demo?: string;
  back: string;
  front?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "habita",
    name: "habita",
    what: { en: "Residential complex management", es: "Gestión de conjuntos residenciales" },
    points: {
      en: ["Wompi payments verified by signed webhook", "JWT with rotating refresh tokens", "Docker on AWS EC2 · CI/CD with rollback"],
      es: ["Pagos Wompi verificados con webhook firmado", "JWT con refresh tokens rotativos", "Docker en AWS EC2 · CI/CD con rollback"],
    },
    tags: "Spring Boot · PostgreSQL · Next.js",
    demo: "https://my-project-sable-nine.vercel.app",
    back: "https://github.com/manuel20051208/Habita-Back-End",
    front: "https://github.com/manuel20051208/Habita-Front-End",
  },
  {
    id: "biz-admin",
    name: "biz-admin",
    what: { en: "Multi-vendor e-commerce", es: "E-commerce multivendedor" },
    points: {
      en: ["Row locks: no coupon or item sold twice", "Materialized-view dashboard · Caffeine cache", "PDF & Excel sales reports"],
      es: ["Bloqueo por fila: nada se vende dos veces", "Dashboard con vistas materializadas · caché Caffeine", "Reportes de ventas en PDF y Excel"],
    },
    tags: "Spring Boot · PostgreSQL · Next.js",
    demo: "https://application-biz-admin.vercel.app/login",
    back: "https://github.com/manuel20051208/Api-Project",
    front: "https://github.com/manuel20051208/ApplicationBizAdmin",
  },
];

export const COPY = {
  en: {
    role: "Java backend developer",
    loc: "Barranquilla, CO",
    status: "open to work",
    mode: "remote / hybrid",
    tagline: "I build tested Java APIs and ship them to production.",
    demo: "demo",
    code: "code",
    front: "front",
    pipeline: ["tests", "57 passed", "docker image", "ghcr", "deploy", "aws ec2", "live", "https"],
    pipeNote: "every push to main · if a test fails, nothing ships",
    copy: "copy",
    copied: "copied",
    built: "built with Next.js · deployed on Vercel",
  },
  es: {
    role: "Desarrollador backend Java",
    loc: "Barranquilla, CO",
    status: "disponible",
    mode: "remoto / híbrido",
    tagline: "Construyo APIs en Java probadas y las llevo a producción.",
    demo: "demo",
    code: "código",
    front: "front",
    pipeline: ["tests", "57 ok", "imagen docker", "ghcr", "deploy", "aws ec2", "en vivo", "https"],
    pipeNote: "cada push a main · si un test falla, no sale nada",
    copy: "copiar",
    copied: "copiado",
    built: "hecho con Next.js · desplegado en Vercel",
  },
} satisfies Record<Lang, unknown>;
