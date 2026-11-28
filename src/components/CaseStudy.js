import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowRight, FiArrowUpRight, FiX } from "react-icons/fi";
import { allProjects, findProject } from "../data/projects";
import { Badge, BrowserFrame, TechChip } from "./ui";
import RagDemo from "./RagDemo";

export function ArchitectureFlow({ flow, accent }) {
  return (
    <ol className="flow" style={accent ? { "--accent-c": accent } : undefined}>
      {flow.map((n, i) => (
        <motion.li
          key={n.label}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08, duration: 0.5 }}
        >
          <span className="flow__n">{String(i + 1).padStart(2, "0")}</span>
          <strong>{n.label}</strong>
          <small>{n.sub}</small>
        </motion.li>
      ))}
    </ol>
  );
}

function Content({ p, onOpen }) {
  const isConcept = p.kind === "concept";
  const idx = allProjects.findIndex((x) => x.slug === p.slug);
  const next = allProjects[(idx + 1) % allProjects.length];
  const shots = p.gallery || [{ src: p.image, label: p.name, alt: `${p.name} screenshot` }];
  const [shot, setShot] = useState(0);

  return (
    <>
      {isConcept ? (
        <div className="cs__hero cs__hero--concept" style={{ "--accent-c": p.accent }}>
          <span className="concept__orb" aria-hidden="true" />
          <div className="notice notice--inline">
            <span className="notice__tag">Concept</span>
            <p><strong>An architecture concept, not a shipped product.</strong> I designed this to show how I'd build it. There is no live site, no users and no client behind it.</p>
          </div>
          <h2 id="cs-title">{p.name}</h2>
          <p className="cs__tagline">{p.tagline}</p>
        </div>
      ) : (
        <div className="cs__hero">
          <BrowserFrame src={shots[shot].src} alt={shots[shot].alt} url={p.url} />
          {shots.length > 1 && (
            <div className="shots" role="tablist" aria-label="Screenshots">
              {shots.map((x, i) => (
                <button key={x.src} role="tab" aria-selected={i === shot} className={i === shot ? "is-active" : ""} onClick={() => setShot(i)}>
                  <img src={x.src} alt="" loading="lazy" />
                  <span>{x.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="cs__grid">
        <div className="cs__main">
          {!isConcept && (
            <>
              <h2 id="cs-title">{p.name}{p.alias && <span className="project__alias">{p.alias}</span>}</h2>
              <p className="cs__tagline">{p.tagline}</p>
            </>
          )}

          <h3 className="cs__h">Overview</h3>
          <p>{p.overview}</p>

          <h3 className="cs__h">{isConcept ? "Key capabilities" : "What I built"}</h3>
          <ul className="cs__list">
            {(isConcept ? p.features : p.contributions).map((c) => <li key={c}>{c}</li>)}
          </ul>

          {!isConcept && (
            <>
              <h3 className="cs__h">Outcome</h3>
              <ul className="cs__list cs__list--impact">
                {p.impact.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </>
          )}
        </div>

        <aside className="cs__meta">
          <dl>
            <div><dt>Status</dt><dd><Badge kind={p.kind} /></dd></div>
            {p.role && <div><dt>My role</dt><dd>{p.role}</dd></div>}
            {p.org && <div><dt>Company</dt><dd>{p.org}</dd></div>}
            {p.period && <div><dt>Period</dt><dd>{p.period}</dd></div>}
          </dl>
          <div className="cs__stack">
            <span className="cs__h">{isConcept ? "Planned stack" : "Tech stack"}</span>
            <div className="chips">{p.stack.map((t) => <TechChip key={t} id={t} />)}</div>
          </div>
          {p.url && (
            <a className="btn btn--primary btn--block" href={p.url} target="_blank" rel="noreferrer noopener">
              Visit live site <FiArrowUpRight aria-hidden="true" />
            </a>
          )}
        </aside>
      </div>

      <section className="cs__arch">
        <h3 className="cs__h">{isConcept ? "Proposed architecture" : "Architecture at a glance"}</h3>
        <ArchitectureFlow flow={p.flow} accent={p.accent} />
      </section>

      {p.demo === "rag" && <RagDemo />}

      <button className="cs__next" onClick={() => onOpen(next.slug)}>
        <span>Next {next.kind === "concept" ? "concept" : "project"}</span>
        <strong>{next.name}</strong>
        <FiArrowRight aria-hidden="true" />
      </button>
    </>
  );
}

export default function CaseStudy({ slug, onClose, onOpen }) {
  const p = slug ? findProject(slug) : null;
  const scroller = useRef(null);
  const closeBtn = useRef(null);

  // Lock page scroll and restore focus when the dialog closes.
  useEffect(() => {
    if (!p) return undefined;
    const previous = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current && closeBtn.current.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      previous && previous.focus && previous.focus({ preventScroll: true });
    };
  }, [p, onClose]);

  // Jump back to the top when moving between projects.
  useEffect(() => {
    if (scroller.current) scroller.current.scrollTop = 0;
  }, [slug]);

  return (
    <AnimatePresence>
      {p && (
        <motion.div className="cs" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} onMouseDown={onClose}>
          <motion.div
            className="cs__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cs-title"
            initial={{ y: 60, opacity: 0, scale: 0.985 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="cs__bar">
              <span className="cs__crumb"><Badge kind={p.kind} /> {p.kind === "concept" ? "Architecture concept" : "Case study"}</span>
              <button ref={closeBtn} className="icon-btn" onClick={onClose} aria-label="Close case study"><FiX /></button>
            </div>
            <div className="cs__scroll" ref={scroller} data-lenis-prevent>
              <Content p={p} onOpen={onOpen} key={p.slug} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
