import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { tech } from "../data/tech";

/** Fades and lifts content in as it enters the viewport. */
export function Reveal({ children, delay = 0, y = 28, as = "div", className, ...rest }) {
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/** Pulls its child slightly toward the pointer. Disabled on touch devices. */
export function Magnetic({ children, strength = 0.3, className }) {
  const ref = useRef(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });

  const onMove = (e) => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div ref={ref} className={className} style={{ x, y, display: "inline-block" }} onMouseMove={onMove} onMouseLeave={reset}>
      {children}
    </motion.div>
  );
}

export function TechChip({ id, compact = false }) {
  const { name, Icon } = tech(id);
  return (
    <span className={`chip${compact ? " chip--compact" : ""}`}>
      <Icon aria-hidden="true" />
      <span>{name}</span>
    </span>
  );
}

export function SectionHeader({ index, label, title, children }) {
  return (
    <header className="section-head">
      <Reveal className="section-head__meta">
        <span className="eyebrow">
          <span className="eyebrow__idx">{index}</span> {label}
        </span>
      </Reveal>
      <Reveal as="h2" className="section-head__title" delay={0.05}>
        {title}
      </Reveal>
      {children && (
        <Reveal as="p" className="section-head__lede" delay={0.12}>
          {children}
        </Reveal>
      )}
    </header>
  );
}

export const Badge = ({ kind }) =>
  kind === "concept" ? (
    <span className="badge badge--concept" title="Architecture concept: not shipped, not client work">
      Concept
    </span>
  ) : (
    <span className="badge badge--live">Shipped</span>
  );

/** Fake browser chrome around a screenshot. */
export function BrowserFrame({ src, alt, url, className = "" }) {
  const host = url ? url.replace(/^https?:\/\//, "").replace(/\/.*$/, "") : "";
  return (
    <div className={`frame ${className}`}>
      <div className="frame__bar">
        <span className="frame__dots" aria-hidden="true">
          <i /><i /><i />
        </span>
        <span className="frame__url">{host}</span>
      </div>
      <div className="frame__body">
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      </div>
    </div>
  );
}
