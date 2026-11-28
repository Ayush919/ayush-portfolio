import React, { useRef } from "react";

/**
 * Card with a cursor-following highlight and a very slight 3D tilt.
 * Pure CSS variables: no re-renders while the pointer moves.
 */
export function Tilt({ children, className = "", max = 4, as: Comp = "div", ...rest }) {
  const ref = useRef(null);

  const onMove = (e) => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--x", `${x * 100}%`);
    el.style.setProperty("--y", `${y * 100}%`);
    el.style.setProperty("--rx", `${(0.5 - y) * max}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * max}deg`);
  };
  const onLeave = () => {
    const el = ref.current;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <Comp ref={ref} className={`tilt ${className}`} onPointerMove={onMove} onPointerLeave={onLeave} {...rest}>
      {children}
    </Comp>
  );
}
