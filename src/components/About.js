import React from "react";
import { aboutParagraphs, impact, profile } from "../data/profile";
import { Reveal, SectionHeader, TechChip } from "./ui";
import { Tilt } from "./Tilt";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHeader index="01" label="About" title={<>I turn complex problems into <em>calm, reliable</em> products.</>} />

        <div className="about">
          <div className="about__text">
            {aboutParagraphs.map((p, i) => (
              <Reveal as="p" key={i} delay={0.05 * i}>
                {p}
              </Reveal>
            ))}
          </div>

          <Reveal className="about__card glass" delay={0.1}>
            <dl>
              <div><dt>Based in</dt><dd>{profile.location}</dd></div>
              <div><dt>Role</dt><dd>{profile.role}</dd></div>
              <div><dt>Currently</dt><dd>Desk Study · iTinker</dd></div>
              <div><dt>Focus</dt><dd>AI integration, backend architecture, full-stack delivery</dd></div>
              <div><dt>Education</dt><dd>B.Tech, Information Technology</dd></div>
            </dl>
          </Reveal>
        </div>

        <div id="impact" className="impact-head">
          <Reveal className="eyebrow"><span className="eyebrow__idx">02</span> Achievements &amp; impact</Reveal>
        </div>

        <div className="bento">
          {impact.map((card, i) => (
            <Reveal key={card.id} delay={0.05 * (i % 3)} className={`bento__cell bento__cell--${card.size}`}>
              <Tilt className={`card card--${card.size}`}>
                {card.stat && <div className="card__stat">{card.stat}</div>}
                {card.kicker && <span className="card__kicker">{card.kicker}</span>}
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                {card.tags && (
                  <div className="chips">
                    {card.tags.map((t) => <TechChip key={t} id={t} compact />)}
                  </div>
                )}
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
