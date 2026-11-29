"use client";

import { useEffect, useState } from "react";
import { CONTACT, COPY, LINKS, PROJECTS, STACK, type Lang } from "@/lib/content";
import Typist from "./Typist";

function Cmd({ children }: { children: string }) {
  return (
    <h2 className="cmd">
      <span className="g">$</span> {children}
    </h2>
  );
}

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
      /* mailto link still works */
    }
  };

  return (
    <>
      <div className="grid-bg" aria-hidden />
      <header className="top wrap">
        <span className="logo">
          <span className="g">~</span>/manuel<span className="caret">_</span>
        </span>
        <div className="lang" role="group" aria-label="Language">
          <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>en</button>
          <button className={lang === "es" ? "on" : ""} onClick={() => setLang("es")}>es</button>
        </div>
      </header>

      <main className="wrap">
        <section className="hero">
          <div className="hero-text">
            <Cmd>whoami</Cmd>
            <h1>Manuel Ramos<span className="caret">_</span></h1>
            <p className="kv"><span className="k">role</span>{t.role}</p>
            <p className="kv"><span className="k">from</span>{t.loc}</p>
            <p className="kv">
              <span className="k">status</span>
              <span className="live"><i />{t.status}</span>
              <span className="d">· {t.mode}</span>
            </p>
            <p className="tagline"># {t.tagline}</p>
            <div className="btns">
              <a className="btn main" href={`mailto:${CONTACT.email}`}>email</a>
              <a className="btn wa" href={`https://wa.me/${CONTACT.phone}`} target="_blank" rel="noreferrer">whatsapp</a>
              <a className="btn" href={LINKS.linkedin} target="_blank" rel="noreferrer">linkedin</a>
              <a className="btn" href={LINKS.github} target="_blank" rel="noreferrer">github</a>
            </div>
          </div>
          <Typist />
        </section>

        <section>
          <Cmd>ls stack/</Cmd>
          <div className="stack">
            {STACK.map(([i, n]) => (
              <span key={i} className="chip">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/stack/${i}.svg`} alt="" width={20} height={20} />
                {n}
              </span>
            ))}
          </div>
        </section>

        <section>
          <Cmd>ls projects/</Cmd>
          <div className="projects">
            {PROJECTS.map((p) => (
              <article key={p.id} className="proj">
                <div className="proj-head">
                  <h3><span className="b">{p.name}/</span></h3>
                  <span className="tag">[ live ]</span>
                </div>
                <p className="what">{p.what[lang]}</p>
                <ul>
                  {p.points[lang].map((x) => <li key={x}>{x}</li>)}
                </ul>
                <p className="d small">{p.tags}</p>
                <p className="links">
                  {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">{t.demo} ↗</a>}
                  <a href={p.back} target="_blank" rel="noreferrer">{t.code} ↗</a>
                  {p.front && <a href={p.front} target="_blank" rel="noreferrer">{t.front} ↗</a>}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <Cmd>git push origin main</Cmd>
          <ol className="pipe">
            {[0, 2, 4, 6].map((i, k) => (
              <li key={i} style={{ animationDelay: `${k * 0.6}s` }}>
                <span className="ok">✓</span> {t.pipeline[i]} <span className="d">{t.pipeline[i + 1]}</span>
              </li>
            ))}
          </ol>
          <p className="d small"># {t.pipeNote}</p>
        </section>

        <section>
          <Cmd>contact</Cmd>
          <div className="contact">
            <p className="kv"><span className="k">email</span><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <button className="mini" onClick={copy}>{copied ? `✓ ${t.copied}` : t.copy}</button></p>
            <p className="kv"><span className="k">whatsapp</span><a href={`https://wa.me/${CONTACT.phone}`} target="_blank" rel="noreferrer">{CONTACT.phoneLabel}</a></p>
            <p className="kv"><span className="k">linkedin</span><a href={LINKS.linkedin} target="_blank" rel="noreferrer">in/manuel-ramos-26065723b</a></p>
            <p className="kv"><span className="k">github</span><a href={LINKS.github} target="_blank" rel="noreferrer">manuel20051208</a></p>
          </div>
        </section>
      </main>

      <footer className="wrap foot">
        <span>© {new Date().getFullYear()} Manuel Ramos Romero</span>
        <a href={LINKS.source} target="_blank" rel="noreferrer">{t.built} ↗</a>
      </footer>
    </>
  );
}
