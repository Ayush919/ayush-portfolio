import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FiArrowDownRight, FiDownload } from "react-icons/fi";
import { heroFacts, profile } from "../data/profile";
import { TECH } from "../data/tech";
import { useScrollTo } from "../hooks/useLenis";
import { Magnetic } from "./ui";

const ease = [0.22, 1, 0.36, 1];

/** One line of the headline, masked so the text rises into place. */
const Line = ({ children, delay }) => (
  <span className="hero__line">
    <motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.1, delay, ease }}>
      {children}
    </motion.span>
  </span>
);

export default function Hero() {
  const goTo = useScrollTo();
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 70, damping: 18 });
  const sy = useSpring(my, { stiffness: 70, damping: 18 });
  const tiltX = useTransform(sy, [-0.5, 0.5], [6, -6]);
  const tiltY = useTransform(sx, [-0.5, 0.5], [-8, 8]);
  const floatX = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const floatY = useTransform(sy, [-0.5, 0.5], [-10, 10]);
  const negX = useTransform(floatX, (v) => -v);
  const negY = useTransform(floatY, (v) => -v);

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    mx.set(px - 0.5);
    my.set(py - 0.5);
    ref.current.style.setProperty("--mx", `${px * 100}%`);
    ref.current.style.setProperty("--my", `${py * 100}%`);
  };

  return (
    <section id="top" className="hero" ref={ref} onPointerMove={onMove}>
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__aurora hero__aurora--a" />
        <div className="hero__aurora hero__aurora--b" />
        <div className="hero__grid" />
        <div className="hero__spot" />
      </div>

      <div className="wrap hero__inner">
        <div className="hero__copy">
          <motion.div className="status" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.7, ease }}>
            <span className="status__dot" aria-hidden="true" />
            Currently building Desk AI at iTinker
          </motion.div>

          <h1 className="hero__title">
            <Line delay={0.2}>Engineering</Line>
            <Line delay={0.32}>
              <em>intelligent</em> products
            </Line>
            <Line delay={0.44}>that scale.</Line>
          </h1>

          <motion.p className="hero__lede" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.8, ease }}>
            I'm <strong>{profile.name}</strong>, a {profile.role.toLowerCase()} with {profile.years} years of experience building full-stack platforms, RAG-powered AI features and
            real-time backends, from first architecture sketch to production.
          </motion.p>

          <motion.div className="hero__cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.8, ease }}>
            <Magnetic>
              <a className="btn btn--primary" href="#work" onClick={(e) => { e.preventDefault(); goTo("work"); }}>
                View selected work <FiArrowDownRight aria-hidden="true" />
              </a>
            </Magnetic>
            <a className="btn btn--ghost" href={profile.resume} download={profile.resumeFile}>
              <FiDownload aria-hidden="true" /> Download resume
            </a>
          </motion.div>
        </div>

        <motion.div className="hero__visual" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, duration: 1.1, ease }}>
          <motion.div className="portrait" style={{ rotateX: tiltX, rotateY: tiltY }}>
            <img src={profile.photo} alt="Portrait of Ayush Mathur" width="900" height="1134" />
            <div className="portrait__shade" aria-hidden="true" />
            <div className="portrait__tag">
              <strong>{profile.name}</strong>
              <span>{profile.role}</span>
            </div>
          </motion.div>

          <motion.div className="float float--a glass" style={{ x: floatX, y: floatY }}>
            <span className="float__k">Desk AI</span>
            <span className="float__v">RAG · pgvector · streaming</span>
          </motion.div>
          <motion.div className="float float--b glass" style={{ x: negX, y: negY }}>
            <span className="float__k">Full-stack</span>
            <span className="float__v">Next.js · Node · TypeScript</span>
          </motion.div>
          <motion.div className="float float--c glass" style={{ x: floatX, y: negY }}>
            <span className="float__k">Mobile</span>
            <span className="float__v">Flutter · React Native</span>
          </motion.div>
        </motion.div>
      </div>

      <div className="wrap">
        <motion.ul className="facts" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.8, ease }}>
          {heroFacts.map((f) => (
            <li key={f.k}>
              <strong>{f.k}</strong>
              <span>{f.v}</span>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

const marqueeKeys = ["openai", "nextjs", "react", "typescript", "node", "postgres", "redis", "docker", "aws", "flutter", "reactnative", "prisma", "websockets", "stripe", "firebase"];

export function Marquee() {
  const row = marqueeKeys.map((k) => TECH[k]);
  return (
    <div className="marquee" aria-label="Technologies I work with">
      <div className="marquee__track" aria-hidden="true">
        {[...row, ...row, ...row].map(({ name, Icon }, i) => (
          <span key={i} className="marquee__item">
            <Icon /> {name}
          </span>
        ))}
      </div>
    </div>
  );
}
