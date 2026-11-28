import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { education, experience } from "../data/profile";
import { Reveal, SectionHeader, TechChip } from "./ui";

export default function Experience() {
  const [active, setActive] = useState(experience.streams[0].id);
  const stream = experience.streams.find((s) => s.id === active);

  return (
    <section id="experience" className="section">
      <div className="wrap">
        <SectionHeader index="06" label="Experience" title={<>Four-plus years at one company, <em>three products deep.</em></>}>
          One continuous engagement at iTinker, spanning an AI learning platform, a trading platform and a food-community platform.
        </SectionHeader>

        <div className="xp">
          <Reveal className="xp__rail">
            <div className="xp__company">
              <span className="xp__dot" aria-hidden="true" />
              <div>
                <h3>{experience.title}</h3>
                <p>{experience.company}</p>
                <span className="xp__period">{experience.period}</span>
              </div>
            </div>

            <div role="tablist" aria-label="Products worked on" className="xp__tabs">
              {experience.streams.map((s) => (
                <button key={s.id} role="tab" aria-selected={active === s.id} className={active === s.id ? "is-active" : ""} onClick={() => setActive(s.id)}>
                  {active === s.id && <motion.span layoutId="xp-tab" className="xp__tab-bg" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
                  <strong>{s.name}</strong>
                  <small>{s.blurb}</small>
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal className="xp__panel glass" delay={0.08}>
            <AnimatePresence mode="wait">
              <motion.div key={stream.id} role="tabpanel" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.28 }}>
                <span className="eyebrow">{stream.kicker}</span>
                <h4>{stream.name}</h4>
                <ul className="xp__list">
                  {stream.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
                <div className="chips">
                  {stream.stack.map((t) => <TechChip key={t} id={t} compact />)}
                </div>
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>

        <div className="edu">
          <Reveal className="eyebrow">Education</Reveal>
          <div className="edu__grid">
            {education.map((e, i) => (
              <Reveal key={e.school} delay={0.06 * i} className="edu__item">
                <strong>{e.school}</strong>
                <span>{e.detail}</span>
                <em>{e.period}</em>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
