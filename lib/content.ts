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
  ["java", "Java"], ["spring", "Spring Boot"], ["postgres", "PostgreSQL"], ["docker", "Docker"],
  ["aws", "AWS"], ["githubactions", "GitHub Actions"], ["nextjs", "Next.js"], ["ts", "TypeScript"],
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
    name: "Habita",
    what: { en: "residential complex management", es: "gestión de conjuntos residenciales" },
    points: {
      en: ["Wompi payments verified by signed webhook", "JWT", "Docker on AWS EC2"],
      es: ["Pagos Wompi verificados con webhook firmado", "JWT", "Docker en AWS EC2"],
    },
    tags: "Spring Boot · PostgreSQL · Next.js",
    demo: "https://my-project-sable-nine.vercel.app",
    back: "https://github.com/manuel20051208/Habita-Back-End",
    front: "https://github.com/manuel20051208/Habita-Front-End",
  },
  {
    id: "biz-admin",
    name: "Biz Admin",
    what: { en: "multi-vendor e-commerce", es: "e-commerce multivendedor" },
    points: {
      en: ["Row-level locks", "Materialized-view dashboard", "PDF and Excel reports"],
      es: ["Bloqueo por fila", "Dashboard con vistas materializadas", "Reportes en PDF y Excel"],
    },
    tags: "Spring Boot · PostgreSQL · Next.js",
    demo: "https://application-biz-admin.vercel.app/login",
    back: "https://github.com/manuel20051208/Api-Project",
    front: "https://github.com/manuel20051208/ApplicationBizAdmin",
  },
];

export const COPY = {
  en: {
    eyebrow: "Java backend developer  /  Barranquilla, CO",
    status: "Open to work",
    tagline: "I build tested APIs and take them all the way to production.",
    stack: "Stack",
    projects: "Projects",
    contact: "Contact",
    demo: "Demo",
    back: "Backend",
    front: "Frontend",
    copy: "Copy email",
    copied: "Copied",
    built: "Built with Next.js",
  },
  es: {
    eyebrow: "Desarrollador backend Java  /  Barranquilla, CO",
    status: "Disponible",
    tagline: "Construyo APIs probadas y las llevo hasta producción.",
    stack: "Stack",
    projects: "Proyectos",
    contact: "Contacto",
    demo: "Demo",
    back: "Backend",
    front: "Frontend",
    copy: "Copiar correo",
    copied: "Copiado",
    built: "Hecho con Next.js",
  },
} satisfies Record<Lang, unknown>;
