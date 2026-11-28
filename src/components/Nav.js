import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { FiCommand, FiDownload, FiMenu, FiX } from "react-icons/fi";
import { nav, profile } from "../data/profile";
import useScrollSpy from "../hooks/useScrollSpy";
import { useScrollTo } from "../hooks/useLenis";

const ids = nav.map((n) => n.id);

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.2 });
  return <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />;
}

export default function Nav({ onOpenPalette }) {
  const active = useScrollSpy(ids);
  const goTo = useScrollTo();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    // Wait a tick so the body scroll lock is released before scrolling.
    setTimeout(() => goTo(id), 30);
  };

  return (
    <>
      <header className={`nav${scrolled ? " nav--scrolled" : ""}`}>
        <a href="#top" className="nav__brand" onClick={go("top")} aria-label={`${profile.name} – back to top`}>
          <span className="nav__mark">AM</span>
          <span className="nav__name">Ayush Mathur</span>
        </a>

        <nav className="nav__pill" aria-label="Primary">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={go(n.id)} className={active === n.id ? "is-active" : ""}>
              {active === n.id && <motion.span layoutId="nav-active" className="nav__glow" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span>{n.label}</span>
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <button className="nav__kbd" onClick={onOpenPalette} aria-label="Open command menu" data-cursor="Quick jump">
            <FiCommand aria-hidden="true" /> K
          </button>
          <a className="btn btn--sm btn--primary nav__resume" href={profile.resume} download={profile.resumeFile}>
            <FiDownload aria-hidden="true" /> Resume
          </a>
          <button className="nav__burger" onClick={() => setOpen(true)} aria-label="Open menu">
            <FiMenu />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <button className="drawer__close" onClick={() => setOpen(false)} aria-label="Close menu">
              <FiX />
            </button>
            <ul>
              {nav.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i + 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                  <a href={`#${n.id}`} onClick={go(n.id)}>
                    <span className="drawer__idx">0{i + 1}</span>
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a className="btn btn--primary" href={profile.resume} download={profile.resumeFile}>
              <FiDownload aria-hidden="true" /> Download resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
