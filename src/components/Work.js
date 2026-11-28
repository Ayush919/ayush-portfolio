import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { shipped, concepts } from "../data/projects";
import { Badge, Reveal, SectionHeader, TechChip } from "./ui";
import { Tilt } from "./Tilt";

export default function Work({ onOpen }) {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <SectionHeader index="03" label="Selected work" title={<>Products I've <em>shipped</em>, with the story behind each.</>}>
          Real platforms with real users. Open any project for the case study: what I built, how it fits together and the stack underneath.
        </SectionHeader>

        <div className="work">
          {shipped.map((p, i) => (
            <Reveal key={p.slug} delay={0.05 * (i % 2)} className={`work__cell work__cell--${p.span}`}>
              <Tilt as="a" href={`#work/${p.slug}`} className="project" data-cursor="View case study" onClick={(e) => { e.preventDefault(); onOpen(p.slug); }} aria-label={`${p.name} case study`}>
                <div className="project__media">
                  <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" decoding="async" />
                  <div className="project__media-shade" />
                  <span className="project__open"><FiArrowUpRight aria-hidden="true" /></span>
                </div>
                <div className="project__body">
                  <div className="project__top">
                    <Badge kind={p.kind} />
                    <span className="project__role">{p.role}</span>
                  </div>
                  <h3>
                    {p.name}
                    {p.alias && <span className="project__alias">{p.alias}</span>}
                  </h3>
                  <p>{p.tagline}</p>
                  <div className="chips">
                    {p.tags.map((t) => <TechChip key={t} id={t} compact />)}
                  </div>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Labs({ onOpen }) {
  return (
    <section id="labs" className="section section--labs">
      <div className="wrap">
        <SectionHeader index="04" label="Labs · Concepts" title={<>Four things I'd build <em>next</em>.</>}>
          Architecture concepts that show how I'd approach modern AI, real-time and cloud problems.
        </SectionHeader>

        <Reveal className="notice" delay={0.1}>
          <span className="notice__tag">Concept</span>
          <p>
            These are <strong>designs, not shipped products or client work</strong>. Nothing here is deployed, and I don't claim users or results for them. They show how I'd architect each system using the
            stack I already work with.
          </p>
        </Reveal>

        <div className="labs">
          {concepts.map((c, i) => (
            <Reveal key={c.slug} delay={0.06 * (i % 2)} className="labs__cell">
              <Tilt as="a" href={`#work/${c.slug}`} className="concept" style={{ "--accent-c": c.accent }} data-cursor="View concept" onClick={(e) => { e.preventDefault(); onOpen(c.slug); }} aria-label={`${c.name} concept`}>
                <div className="concept__art" aria-hidden="true">
                  <span className="concept__orb" />
                  <ol>
                    {c.flow.map((n, k) => <li key={k} style={{ "--i": k }}>{n.label}</li>)}
                  </ol>
                </div>
                <div className="concept__body">
                  <div className="project__top"><Badge kind="concept" /><span className="project__role">Architecture concept</span></div>
                  <h3>{c.name}</h3>
                  <p>{c.tagline}</p>
                  <div className="chips">{c.tags.map((t) => <TechChip key={t} id={t} compact />)}</div>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
