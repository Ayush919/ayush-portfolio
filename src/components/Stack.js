import React from "react";
import { stackGroups } from "../data/profile";
import { Reveal, SectionHeader, TechChip } from "./ui";
import { Tilt } from "./Tilt";

export default function Stack() {
  return (
    <section id="stack" className="section">
      <div className="wrap">
        <SectionHeader index="05" label="Tech stack" title={<>The tools I reach for, <em>grouped by what they do.</em></>}>
          Everything below is what I use in production today, from LLM orchestration to the databases and infrastructure underneath.
        </SectionHeader>

        <div className="stack">
          {stackGroups.map((g, i) => (
            <Reveal key={g.id} delay={0.04 * (i % 3)} className={`stack__cell${g.featured ? " stack__cell--feature" : ""}`}>
              <Tilt className={`card stack__card${g.featured ? " stack__card--feature" : ""}`}>
                <h3>{g.title}</h3>
                {g.blurb && <p className="stack__blurb">{g.blurb}</p>}
                {g.items.length > 0 && (
                  <div className="chips">
                    {g.items.map((t) => <TechChip key={t} id={t} />)}
                  </div>
                )}
                {g.extra && (
                  <ul className="tags">
                    {g.extra.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                )}
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
