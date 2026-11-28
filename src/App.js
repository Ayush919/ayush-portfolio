import React, { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import "./styles/global.css";
import "./styles/sections.css";
import "./styles/work.css";
import { LenisProvider } from "./hooks/useLenis";
import Nav, { ScrollProgress } from "./components/Nav";
import Hero, { Marquee } from "./components/Hero";
import About from "./components/About";
import Work, { Labs } from "./components/Work";
import Stack from "./components/Stack";
import Experience from "./components/Experience";
import Contact, { Footer, Services } from "./components/Contact";
import CaseStudy from "./components/CaseStudy";
import CommandPalette from "./components/CommandPalette";
import Cursor from "./components/Cursor";
import { findProject } from "./data/projects";

const slugFromHash = () => {
  const m = window.location.hash.match(/^#work\/([\w-]+)$/);
  return m && findProject(m[1]) ? m[1] : null;
};

export default function App() {
  const [slug, setSlug] = useState(slugFromHash);
  const [palette, setPalette] = useState(false);

  // Case studies are deep-linkable: #work/<slug>
  useEffect(() => {
    const sync = () => setSlug(slugFromHash());
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  const open = useCallback((next) => {
    window.history.pushState(null, "", `#work/${next}`);
    setSlug(next);
  }, []);

  const close = useCallback(() => {
    if (window.location.hash.startsWith("#work/")) {
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}#work`);
    }
    setSlug(null);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LenisProvider>
        <a className="skip" href="#about">Skip to content</a>
        <ScrollProgress />
        <Cursor />
        <Nav onOpenPalette={() => setPalette(true)} />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Work onOpen={open} />
          <Labs onOpen={open} />
          <Stack />
          <Experience />
          <Services />
          <Contact />
        </main>
        <Footer />
        <CaseStudy slug={slug} onClose={close} onOpen={open} />
        <CommandPalette open={palette} onClose={() => setPalette(false)} />
      </LenisProvider>
    </MotionConfig>
  );
}
