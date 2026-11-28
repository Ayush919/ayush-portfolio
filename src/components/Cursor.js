import React, { useEffect, useRef, useState } from "react";

/**
 * A soft trailing ring that grows over interactive elements. The native cursor stays
 * visible. Only mounted on devices with a fine pointer and no reduced-motion setting.
 */
export default function Cursor() {
  const ring = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(fine && !reduce);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;
    let tx = -100, ty = -100, x = -100, y = -100, frame;
    const el = ring.current;

    const move = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      const target = e.target.closest ? e.target.closest("[data-cursor], a, button, input, textarea") : null;
      if (target) {
        el.classList.add("is-active");
        setLabel(target.getAttribute("data-cursor") || "");
      } else {
        el.classList.remove("is-active");
        setLabel("");
      }
    };
    const loop = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    frame = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div ref={ring} className="cursor" aria-hidden="true">
      <span className="cursor__label">{label}</span>
    </div>
  );
}
