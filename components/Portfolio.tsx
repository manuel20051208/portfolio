"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { CONTACT, COPY, HERO_STACK, LINKS, SNIPPETS, STACK, TERMINAL_CMD, TERMINAL_ROWS, type Copy, type Lang } from "@/lib/content";

function Icon({ i, size = 18 }: { i: string; size?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/stack/${i}.svg`} alt="" width={size} height={size} className="ico" />;
}

function Contact({ t }: { t: Copy }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked: the mailto link still works */
    }
  };
  return (
    <div className="contact-cards">
      <Spot className="ccard">
        <small className="mono">{t.email}</small>
        <a className="cval" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        <div className="cact">
          <a className="btn primary" href={`mailto:${CONTACT.email}`}>Email ↗</a>
          <button className="btn" onClick={copy}>{copied ? `✓ ${t.copied}` : t.copy}</button>
        </div>
      </Spot>
      {CONTACT.phone && (
        <Spot className="ccard">
          <small className="mono">{t.call}</small>
          <a className="cval" href={`tel:+${CONTACT.phone}`}>{CONTACT.phoneLabel}</a>
          <div className="cact">
            <a className="btn primary wa" href={`https://wa.me/${CONTACT.phone}`} target="_blank" rel="noreferrer">{t.whatsapp} ↗</a>
            <a className="btn" href={`tel:+${CONTACT.phone}`}>{t.call}</a>
          </div>
        </Spot>
      )}
      <Spot className="ccard">
        <small className="mono">Social</small>
        <span className="cval">LinkedIn · GitHub</span>
        <div className="cact">
          <a className="btn" href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a className="btn" href={LINKS.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
      </Spot>
    </div>
  );
}
import { highlight } from "@/lib/highlight";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

/* Card that follows the cursor with a soft light */
function Spot({ className = "", children, style }: { className?: string; children: ReactNode; style?: CSSProperties }) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div className={`spot ${className}`} onMouseMove={onMove} style={style}>
      {children}
    </div>
  );
}

function Terminal({ t }: { t: Copy }) {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(0);
  const [typed, setTyped] = useState("");
  const [run, setRun] = useState(0);
  const cmd = TERMINAL_CMD;

  useEffect(() => {
    if (reduced) {
      setTyped(cmd);
      setShown(TERMINAL_ROWS.length);
      return;
    }
    setTyped("");
    setShown(0);
    let i = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const type = () => {
      i++;
      setTyped(cmd.slice(0, i));
      if (i < cmd.length) timers.push(setTimeout(type, 45));
      else
        for (let k = 1; k <= TERMINAL_ROWS.length; k++) timers.push(setTimeout(() => setShown(k), 500 + k * 650));
    };
    timers.push(setTimeout(type, 600));
    return () => timers.forEach(clearTimeout);
  }, [run, reduced, cmd]);

  const done = shown >= TERMINAL_ROWS.length;
  return (
    <div className="term" aria-label="Terminal: git push origin main, tests 57 passed, image pushed to GHCR, deployed to AWS EC2, health UP">
      <div className="term-bar">
        <i /><i /><i />
        <span>~/api-project</span>
      </div>
      <div className="term-body">
        <p className="line">
          <span className="dim">$</span> {typed}
          {typed.length < cmd.length && <span className="caret" />}
        </p>
        {TERMINAL_ROWS.map((row, k) =>
          shown > k ? (
            <p className="line row in" key={row.label}>
              <b>ok</b>
              <span className="dim">{row.label}</span>
              <span className="val">{row.value}</span>
            </p>
          ) : (
            <p className="line row ghost" key={row.label} aria-hidden>
              &nbsp;
            </p>
          ),
        )}
        <div className="term-foot">
          <p className="line">
            <span className="dim">$</span> {done && <span className="caret" />}
          </p>
          <button className="replay" onClick={() => setRun((r) => r + 1)} disabled={!done}>
            ↻ {t.replay}
          </button>
        </div>
      </div>
    </div>
  );
}

function Browser({ src, alt, url }: { src: string; alt: string; url: string }) {
  return (
    <div className="browser">
      <div className="browser-bar">
        <i /><i /><i />
        <span>{url.replace("https://", "")}</span>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" />
    </div>
  );
}

function DashMock({ label }: { label: string }) {
  const bars = [38, 62, 48, 74, 58, 88, 70];
  return (
    <div className="browser dash" role="img" aria-label={label}>
      <div className="browser-bar">
        <i /><i /><i />
        <span>application-biz-admin.vercel.app</span>
      </div>
      <div className="dash-body">
        <aside>
          <b>BizAdmin</b>
          {["Dashboard", "Inventario", "Ventas", "Clientes", "Cupones", "Segunda mano"].map((x, i) => (
            <span key={x} className={i === 0 ? "on" : ""}>{x}</span>
          ))}
        </aside>
        <div className="dash-main">
          <div className="kpis">
            {[
              ["Ventas", "$ 4.820.000"],
              ["Pedidos", "128"],
              ["Clientes", "342"],
            ].map(([k, v]) => (
              <div key={k}>
                <small>{k}</small>
                <strong>{v}</strong>
              </div>
            ))}
          </div>
          <div className="chart">
            {bars.map((h, i) => (
              <span key={i} style={{ "--h": `${h}%`, "--d": `${i * 70}ms` } as CSSProperties} />
            ))}
          </div>
          <div className="rows">
            {["SH-1042  ·  Bicicleta", "CUP-OFF20  ·  aplicado", "Reporte  ·  ventas.xlsx"].map((r) => (
              <p key={r}>{r}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Pipeline({ t }: { t: Copy }) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || reduced) return;
    const id = setInterval(() => setActive((a) => (a + 1) % t.steps.length), 2600);
    return () => clearInterval(id);
  }, [paused, reduced, t.steps.length]);

  return (
    <div className="pipe" onMouseLeave={() => setPaused(false)}>
      <ol className="pipe-row">
        {t.steps.map((s, i) => (
          <li key={s.k} className={i === t.steps.length - 1 ? "last" : ""}>
            <button
              className={`step ${i === active ? "on" : ""} ${i < active ? "past" : ""}`}
              onMouseEnter={() => { setActive(i); setPaused(true); }}
              onFocus={() => { setActive(i); setPaused(true); }}
              onClick={() => { setActive(i); setPaused(true); }}
              aria-pressed={i === active}
            >
              <small>{s.k}</small>
              <strong>{s.t}</strong>
            </button>
            {i < t.steps.length - 1 && <span className="wire" aria-hidden />}
          </li>
        ))}
      </ol>
      <p className="pipe-detail" aria-live="polite">
        <span className="mono dim">{String(active + 1).padStart(2, "0")} / {t.steps[active].k}</span>
        {t.steps[active].d}
      </p>
    </div>
  );
}

function CodeTabs({ t }: { t: Copy }) {
  const [tab, setTab] = useState(0);
  const s = SNIPPETS[tab];
  return (
    <Spot className="code">
      <div className="code-tabs" role="tablist">
        {SNIPPETS.map((x, i) => (
          <button key={x.id} role="tab" aria-selected={i === tab} className={i === tab ? "on" : ""} onClick={() => setTab(i)}>
            {x.file}
          </button>
        ))}
      </div>
      <pre>
        <code>
          {highlight(s.code, s.lang).map((tok, i) => (
            <span key={i} className={tok.c}>{tok.t}</span>
          ))}
        </code>
      </pre>
      <p className="code-foot mono">
        {s.repo} · {t.codeSub}
      </p>
    </Spot>
  );
}

export default function Portfolio() {
  const [lang, setLang] = useState<Lang>("en");
  const t = COPY[lang];
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "es") setLang(saved);
    else if (navigator.language.toLowerCase().startsWith("es")) setLang("es");
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("lang", lang);
  }, [lang]);
  useEffect(() => {
    const on = () => navRef.current?.classList.toggle("scrolled", window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <div className="bg-grid" aria-hidden />
      <div className="bg-glow" aria-hidden />

      <nav ref={navRef} className="nav">
        <a href="#top" className="logo mono">mr<span>_</span></a>
        <div className="nav-links">
          <a href="#work">{t.nav.work}</a>
          <a href="#ship">{t.nav.ship}</a>
          <a href="#code">{t.nav.code}</a>
          <a href="#contact">{t.nav.contact}</a>
        </div>
        <div className="nav-right">
          <span className="pill"><i className="dot" />{t.open}</span>
          <div className="lang" role="group" aria-label="Language">
            <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>EN</button>
            <button className={lang === "es" ? "on" : ""} onClick={() => setLang("es")}>ES</button>
          </div>
        </div>
      </nav>

      <main id="top">
        <section className="hero wrap">
          <div className="hero-copy">
            <p className="eyebrow mono">{t.eyebrow}</p>
            <h1>
              Manuel Ramos<span className="soft">_</span>
            </h1>
            <p className="lead">
              {t.lead1}
              <br />
              <span className="muted">{t.lead2}</span>
            </p>
            <div className="chips mono">
              {HERO_STACK.map((c) => (
                <span key={c.n} className="ichip"><Icon i={c.i} />{c.n}</span>
              ))}
            </div>
            <div className="ctas">
              <a className="btn primary" href="#work">{t.ctaWork} ↓</a>
              <a className="btn" href={LINKS.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a className="btn" href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
          </div>
          <Terminal t={t} />
        </section>

        <section className="stats wrap">
          {t.stats.map((s) => (
            <div key={s.l}>
              <strong>{s.n}</strong>
              <span>{s.l}</span>
            </div>
          ))}
        </section>

        <section id="work" className="wrap section">
          <header className="sec-head">
            <h2>{t.workTitle}</h2>
            <p>{t.workSub}</p>
          </header>

          <Spot className="project">
            <div className="project-copy">
              <p className="eyebrow mono">{t.habita.tag}</p>
              <h3>{t.habita.title} <span className="live"><i className="dot" />live</span></h3>
              <p className="pitch">{t.habita.pitch}</p>
              <ul>{t.habita.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <p className="tags mono">Spring Boot 4 · JWT · Wompi · PostgreSQL · Docker · AWS EC2 · Next.js 16</p>
              <div className="links">
                <a className="btn primary" href={LINKS.habitaDemo} target="_blank" rel="noreferrer">{t.demo} ↗</a>
                <a className="btn" href={LINKS.habitaBack} target="_blank" rel="noreferrer">{t.backend}</a>
                <a className="btn" href={LINKS.habitaFront} target="_blank" rel="noreferrer">{t.frontend}</a>
              </div>
            </div>
            <div className="project-visual">
              <Browser src="/shots/habita-admin-tablero.webp" alt="Habita admin dashboard" url={LINKS.habitaDemo} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="phone" src="/shots/habita-movil-residente.webp" alt="Habita resident view on a phone" loading="lazy" />
            </div>
          </Spot>

          <Spot className="project flip">
            <div className="project-copy">
              <p className="eyebrow mono">{t.biz.tag}</p>
              <h3>{t.biz.title} <span className="live"><i className="dot" />live</span></h3>
              <p className="pitch">{t.biz.pitch}</p>
              <ul>{t.biz.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <p className="tags mono">Spring Boot · Flyway · Caffeine · PostgreSQL · Docker · GHCR · AWS EC2 · Next.js 16</p>
              <div className="links">
                <a className="btn primary" href={LINKS.bizDemo} target="_blank" rel="noreferrer">{t.demo} ↗</a>
                <a className="btn" href={LINKS.bizBack} target="_blank" rel="noreferrer">{t.backend}</a>
                <a className="btn" href={LINKS.bizFront} target="_blank" rel="noreferrer">{t.frontend}</a>
              </div>
            </div>
            <div className="project-visual">
              <DashMock label={t.mock} />
            </div>
          </Spot>

          <div className="also">
            <p className="eyebrow mono">{t.alsoTitle}</p>
            <a className="also-card" href={LINKS.skills} target="_blank" rel="noreferrer">
              <strong>claude-code-skills ↗</strong>
              <span>{t.skillsDesc}</span>
            </a>
          </div>
        </section>

        <section id="stack" className="wrap section">
          <header className="sec-head">
            <h2>{t.stackTitle}</h2>
            <p>{t.stackSub}</p>
          </header>
          <div className="stack-grid">
            {STACK.map((g) => (
              <Spot key={g.g} className="stack-group">
                <p className="eyebrow mono">{t.groups[g.g]}</p>
                <div className="stack-items">
                  {g.items.map(([i, n]) => (
                    <div key={i} className="stack-item">
                      <Icon i={i} size={44} />
                      <span>{n}</span>
                    </div>
                  ))}
                </div>
              </Spot>
            ))}
          </div>
        </section>

        <section id="ship" className="wrap section">
          <header className="sec-head">
            <h2>{t.shipTitle}</h2>
            <p>{t.shipSub}</p>
          </header>
          <Pipeline t={t} />
        </section>

        <section id="code" className="wrap section">
          <header className="sec-head">
            <h2>{t.codeTitle}</h2>
          </header>
          <CodeTabs t={t} />
          <div className="learn">
            <p className="eyebrow mono">{t.learnTitle}</p>
            <div className="chips mono">
              {t.learn.map((l) => <span key={l}>{l}</span>)}
            </div>
          </div>
        </section>

        <section id="contact" className="wrap contact">
          <h2>{t.contactTitle}</h2>
          <p>{t.contactSub}</p>
          <Contact t={t} />
        </section>
      </main>

      <footer className="wrap footer mono">
        <span>© {new Date().getFullYear()} Manuel Ramos Romero</span>
        <span>
          {t.footer} <a href={LINKS.source} target="_blank" rel="noreferrer">{t.sourceLink} ↗</a>
        </span>
      </footer>
    </>
  );
}
