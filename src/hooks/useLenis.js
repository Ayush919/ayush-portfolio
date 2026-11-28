import React, { createContext, useContext, useEffect, useState } from "react";
import Lenis from "lenis";

const LenisContext = createContext(null);

/** Smooth, inertial scrolling. Skipped entirely for users who prefer reduced motion. */
export function LenisProvider({ children }) {
  const [lenis, setLenis] = useState(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const instance = new Lenis({ lerp: 0.1 });
    let frame;
    const loop = (time) => {
      instance.raf(time);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    setLenis(instance);
    return () => {
      cancelAnimationFrame(frame);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

export const useLenis = () => useContext(LenisContext);

/** Scrolls to a section by id, using Lenis when available. */
export function useScrollTo() {
  const lenis = useLenis();
  return (id) => {
    const el = id === "top" ? document.body : document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(id === "top" ? 0 : el, { offset: -20, duration: 1.2 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
}
