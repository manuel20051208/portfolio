export type Lang = "en" | "es";

export const LINKS = {
  github: "https://github.com/manuel20051208",
  linkedin: "https://www.linkedin.com/in/manuel-ramos-26065723b",
  habitaDemo: "https://my-project-sable-nine.vercel.app",
  habitaBack: "https://github.com/manuel20051208/Habita-Back-End",
  habitaFront: "https://github.com/manuel20051208/Habita-Front-End",
  bizDemo: "https://application-biz-admin.vercel.app/login",
  bizBack: "https://github.com/manuel20051208/Api-Project",
  bizFront: "https://github.com/manuel20051208/ApplicationBizAdmin",
  skills: "https://github.com/manuel20051208/claude-code-skills",
  source: "https://github.com/manuel20051208/portfolio",
};

// phone: digits with country code, e.g. "573001234567". Empty string hides phone and WhatsApp.
export const CONTACT = {
  email: "manuelramos09544@gmail.com",
  phone: "",
  phoneLabel: "",
};

export const HERO_STACK = [
  { i: "java", n: "Java 25" },
  { i: "spring", n: "Spring Boot 4" },
  { i: "postgres", n: "PostgreSQL 16" },
  { i: "docker", n: "Docker" },
  { i: "aws", n: "AWS EC2" },
  { i: "nextjs", n: "Next.js" },
];

export const STACK = [
  { g: "backend", items: [["java", "Java"], ["spring", "Spring Boot"], ["hibernate", "JPA / Hibernate"], ["postgres", "PostgreSQL"], ["maven", "Maven"]] },
  { g: "devops", items: [["docker", "Docker"], ["aws", "AWS EC2"], ["githubactions", "GitHub Actions"], ["nginx", "Nginx"], ["linux", "Linux"], ["git", "Git"]] },
  { g: "frontend", items: [["nextjs", "Next.js"], ["react", "React"], ["ts", "TypeScript"], ["tailwind", "Tailwind"], ["vercel", "Vercel"]] },
] as const;

const en = {
  nav: { work: "Work", ship: "How I ship", code: "Code", contact: "Contact" },
  stackTitle: "Stack",
  stackSub: "What my projects are actually built with.",
  groups: { backend: "Backend & Data", devops: "DevOps & Cloud", frontend: "Frontend" } as Record<string, string>,
  email: "Email",
  copy: "Copy",
  copied: "Copied",
  call: "Phone",
  whatsapp: "WhatsApp",
  open: "Open to work",
  eyebrow: "Java backend developer · Barranquilla, CO",
  lead1: "I build secure, tested Java APIs",
  lead2: "and take them all the way to production.",
  ctaWork: "See my work",
  replay: "replay",
  stats: [
    { n: "2", l: "full-stack apps live in production" },
    { n: "57", l: "automated tests guarding Biz Admin" },
    { n: "3", l: "CI/CD jobs: test, build, deploy" },
    { n: "0", l: "secrets committed to a repo" },
  ],
  workTitle: "Selected work",
  workSub: "Two real systems, each with its own API, database, frontend and deploy pipeline.",
  habita: {
    tag: "01 / Residential",
    title: "Habita",
    pitch:
      "The admin issues monthly fees, residents pay online and book common areas, and guards control who comes in. One system instead of spreadsheets, cash and paper logbooks.",
    points: [
      "The server sets the amount and only approves a Wompi payment after a signed webhook plus a direct status check.",
      "JWT with rotating refresh tokens and role-based access on every endpoint.",
      "Docker on AWS EC2 behind Nginx + HTTPS, PostgreSQL on Neon, CI/CD with automatic rollback.",
    ],
  },
  biz: {
    tag: "02 / E-commerce",
    title: "Biz Admin",
    pitch:
      "A multi-vendor marketplace: sellers manage products, orders, customers, coupons and inventory; customers shop, review and resell second-hand.",
    points: [
      "Coupons and second-hand stock locked per row (SELECT … FOR UPDATE) so two buyers can't take the same thing.",
      "Dashboard and rankings on PostgreSQL materialized views, hot reads cached with Caffeine.",
      "Sales reports exported to PDF and Excel.",
    ],
  },
  demo: "Live demo",
  backend: "Backend",
  frontend: "Frontend",
  mock: "Illustration of the seller dashboard",
  alsoTitle: "Also built",
  skillsDesc:
    "Claude Code skills I made for my own workflow: UML diagrams generated from code, tidy draw.io layouts and monochrome README graphics.",
  shipTitle: "How I ship",
  shipSub: "Every push to main goes through the same road. If a test fails, nothing ships.",
  steps: [
    { k: "Local", t: "git push", d: "Work lands on main. That single push is the only manual step." },
    { k: "GitHub Actions", t: "Tests", d: "JUnit and Spring Boot tests run against a real PostgreSQL 16 service container. Red means stop." },
    { k: "GHCR", t: "Image", d: "Multi-stage Docker build: JRE-only runtime, non-root user, health check. Tagged :latest and :sha for rollbacks." },
    { k: "Deploy", t: "SSH", d: "A short-lived token logs the VM into GHCR, then docker compose pulls the new image and restarts." },
    { k: "AWS EC2", t: "Live", d: "Spring Boot behind Nginx with HTTPS. JVM tuned to fit a 1 GB VM shared with another API." },
  ],
  codeTitle: "Real code, not slides",
  codeSub: "Short excerpts from the repositories above.",
  learnTitle: "Currently learning",
  learn: ["Advanced SQL", "NoSQL", "Virtual threads", "English B1+ → B2"],
  contactTitle: "Let's build something that ships.",
  contactSub: "Open to backend roles, remote or hybrid. Write me, I answer fast.",
  footer: "Built with Next.js and deployed on Vercel.",
  sourceLink: "Source",
};

const es: typeof en = {
  nav: { work: "Proyectos", ship: "Cómo despliego", code: "Código", contact: "Contacto" },
  stackTitle: "Stack",
  stackSub: "Con lo que de verdad están hechos mis proyectos.",
  groups: { backend: "Backend y datos", devops: "DevOps y nube", frontend: "Frontend" },
  email: "Correo",
  copy: "Copiar",
  copied: "Copiado",
  call: "Teléfono",
  whatsapp: "WhatsApp",
  open: "Disponible",
  eyebrow: "Desarrollador backend Java · Barranquilla, CO",
  lead1: "Construyo APIs en Java seguras y probadas",
  lead2: "y las llevo hasta producción.",
  ctaWork: "Ver proyectos",
  replay: "repetir",
  stats: [
    { n: "2", l: "apps full-stack en producción" },
    { n: "57", l: "tests automáticos cuidando Biz Admin" },
    { n: "3", l: "jobs de CI/CD: test, build, deploy" },
    { n: "0", l: "secretos subidos a un repo" },
  ],
  workTitle: "Proyectos",
  workSub: "Dos sistemas reales, cada uno con su API, base de datos, frontend y pipeline de despliegue.",
  habita: {
    tag: "01 / Residencial",
    title: "Habita",
    pitch:
      "El administrador emite las cuotas, los residentes pagan en línea y reservan zonas comunes, y portería controla quién entra. Un solo sistema en vez de hojas de cálculo, efectivo y libretas.",
    points: [
      "El servidor fija el monto y solo aprueba un pago de Wompi tras un webhook firmado y una consulta directa del estado.",
      "JWT con refresh tokens rotativos y acceso por rol en cada endpoint.",
      "Docker en AWS EC2 detrás de Nginx + HTTPS, PostgreSQL en Neon, CI/CD con rollback automático.",
    ],
  },
  biz: {
    tag: "02 / E-commerce",
    title: "Biz Admin",
    pitch:
      "Un marketplace multivendedor: los vendedores manejan productos, pedidos, clientes, cupones e inventario; los clientes compran, reseñan y revenden de segunda mano.",
    points: [
      "Cupones y stock de segunda mano bloqueados por fila (SELECT … FOR UPDATE) para que dos compradores no se lleven lo mismo.",
      "Dashboard y rankings sobre vistas materializadas de PostgreSQL, lecturas frecuentes en caché con Caffeine.",
      "Reportes de ventas en PDF y Excel.",
    ],
  },
  demo: "Demo en vivo",
  backend: "Backend",
  frontend: "Frontend",
  mock: "Ilustración del panel de vendedor",
  alsoTitle: "También hice",
  skillsDesc:
    "Skills de Claude Code para mi propio flujo: diagramas UML generados desde el código, layouts de draw.io ordenados y gráficos monocromos para README.",
  shipTitle: "Cómo despliego",
  shipSub: "Cada push a main recorre el mismo camino. Si un test falla, no sale nada.",
  steps: [
    { k: "Local", t: "git push", d: "El trabajo llega a main. Ese push es el único paso manual." },
    { k: "GitHub Actions", t: "Tests", d: "Tests de JUnit y Spring Boot contra un PostgreSQL 16 real en un contenedor de servicio. Rojo es alto." },
    { k: "GHCR", t: "Imagen", d: "Build multi-stage de Docker: runtime solo con JRE, usuario sin root, health check. Etiquetas :latest y :sha para rollback." },
    { k: "Deploy", t: "SSH", d: "Un token efímero hace login de la VM en GHCR y docker compose baja la imagen nueva y reinicia." },
    { k: "AWS EC2", t: "En vivo", d: "Spring Boot detrás de Nginx con HTTPS. JVM ajustada para caber en una VM de 1 GB compartida con otra API." },
  ],
  codeTitle: "Código real, no diapositivas",
  codeSub: "Fragmentos cortos de los repositorios de arriba.",
  learnTitle: "Aprendiendo ahora",
  learn: ["SQL avanzado", "NoSQL", "Virtual threads", "Inglés B1+ → B2"],
  contactTitle: "Construyamos algo que llegue a producción.",
  contactSub: "Busco roles backend, remoto o híbrido. Escríbeme, respondo rápido.",
  footer: "Hecho con Next.js y desplegado en Vercel.",
  sourceLink: "Código",
};

export const COPY = { en, es };
export type Copy = typeof en;

export const TERMINAL_CMD = "git push origin main";
export const TERMINAL_ROWS = [
  { label: "tests", value: "57 passed" },
  { label: "image", value: "ghcr.io/…:sha" },
  { label: "deploy", value: "aws ec2" },
  { label: "health", value: "UP" },
];

export type Snippet = { id: string; file: string; repo: string; lang: "java" | "yaml" | "docker"; code: string };

export const SNIPPETS: Snippet[] = [
  {
    id: "wompi",
    file: "FirmaEventosWompi.java",
    repo: "Habita-Back-End",
    lang: "java",
    code: `// checksum = SHA-256(signed properties + timestamp + events secret)
StringBuilder cadena = new StringBuilder();
for (Object propiedad : propiedades) {
    Object valor = valor(data, propiedad.toString());
    if (valor == null) {
        return false;
    }
    cadena.append(comoTexto(valor));
}
cadena.append(comoTexto(timestamp)).append(secretoEventos);

byte[] esperado = sha256Hex(cadena.toString()).getBytes(UTF_8);
byte[] recibido = checksum.trim().toLowerCase(Locale.ROOT).getBytes(UTF_8);
return MessageDigest.isEqual(esperado, recibido);   // constant time`,
  },
  {
    id: "lock",
    file: "CuponRepository.java",
    repo: "Api-Project",
    lang: "java",
    code: `// Row lock by code: two simultaneous purchases can't redeem the same coupon
@Query(value = "SELECT * FROM cupons WHERE LOWER(cupon_code) = LOWER(:code) FOR UPDATE",
       nativeQuery = true)
Optional<Cupon> lockByCode(@Param("code") String code);

// Same idea for refunds: two cancellations can't refund twice
@Lock(LockModeType.PESSIMISTIC_WRITE)
@Query("SELECT s FROM Sale s WHERE s.id = :id")
Optional<Sale> findByIdForUpdate(@Param("id") Long id);`,
  },
  {
    id: "ci",
    file: "api-project.yml",
    repo: "Api-Project",
    lang: "yaml",
    code: `build-docker:
  needs: test                    # no green tests, no image
  permissions:
    packages: write
  steps:
    - uses: docker/build-push-action@v6
      with:
        push: true
        # :latest is what the VM pulls, :sha is immutable for rollbacks
        tags: |
          ghcr.io/\${{ env.REPO_NAME }}:latest
          ghcr.io/\${{ env.REPO_NAME }}:\${{ github.sha }}
        cache-from: type=gha
        cache-to: type=gha,mode=max`,
  },
  {
    id: "docker",
    file: "Dockerfile",
    repo: "Api-Project",
    lang: "docker",
    code: `FROM eclipse-temurin:25-jre-alpine AS runtime
RUN apk add --no-cache curl postgresql-client \\
    && addgroup -S app && adduser -S -G app app
WORKDIR /app
COPY --from=build --chown=app:app /build/target/ApiProject-0.0.1-SNAPSHOT.jar app.jar

# never run as root
USER app
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=60s --retries=5 \\
    CMD curl -fsS http://localhost:8080/actuator/health || exit 1`,
  },
];
