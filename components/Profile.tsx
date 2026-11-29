"use client";

import { useEffect, useState } from "react";
import { CONTACT, COPY, LINKS, PROJECTS, STACK, type Lang } from "@/lib/content";

export default function Profile() {
  const [lang, setLang] = useState<Lang>("en");
  const [copied, setCopied] = useState(false);
  const t = COPY[lang];

  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "es") setLang(saved);
    else if (navigator.language.toLowerCase().startsWith("es")) setLang("es");
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("lang", lang);
  }, [lang]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* the mailto link still works */
    }
  };

  return (
    <div className="page">
      <nav className="top">
        <span className="mark">MR</span>
        <div className="lang" role="group" aria-label="Language">
          <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>EN</button>
          <button className={lang === "es" ? "on" : ""} onClick={() => setLang("es")}>ES</button>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-top">
          <p className="eyebrow">{t.eyebrow}</p>
          <span className="pill"><i />{t.status}</span>
        </div>
        <h1>Manuel Ramos</h1>
        <p className="lead">{t.tagline}</p>
      </header>

      <section>
        <h2 className="label">{t.stack}</h2>
        <div className="stack">
          {STACK.map(([i, n]) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={`/stack/${i}.svg`} alt={n} title={n} width={44} height={44} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="label">{t.projects}</h2>
        <div className="projects">
          {PROJECTS.map((p) => (
            <article key={p.id} className="proj">
              <h3>
                {p.name} <span className="muted">· {p.what[lang]}</span>
              </h3>
              <p className="detail">{p.points[lang].join(" · ")}</p>
              <p className="links">
                {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">{t.demo}</a>}
                <a href={p.back} target="_blank" rel="noreferrer">{t.back}</a>
                {p.front && <a href={p.front} target="_blank" rel="noreferrer">{t.front}</a>}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="label">{t.contact}</h2>
        <p className="contact">
          <a href={`mailto:${CONTACT.email}`}>Email</a>
          <a href={`https://wa.me/${CONTACT.phone}`} target="_blank" rel="noreferrer">WhatsApp</a>
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
        </p>
        <p className="email">
          {CONTACT.email}
          <button onClick={copy}>{copied ? t.copied : t.copy}</button>
        </p>
      </section>

      <footer className="foot">
        <span>© {new Date().getFullYear()} Manuel Ramos Romero</span>
        <a href={LINKS.source} target="_blank" rel="noreferrer">{t.built}</a>
      </footer>
    </div>
  );
}
