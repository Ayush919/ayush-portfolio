import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowRight, FiCopy, FiDownload, FiExternalLink } from "react-icons/fi";
import { nav, profile } from "../data/profile";
import { useScrollTo } from "../hooks/useLenis";

/** ⌘K / Ctrl+K quick-jump menu. */
export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef(null);
  const goTo = useScrollTo();

  const items = useMemo(() => {
    const list = [
      ...nav.map((n) => ({ id: `go-${n.id}`, label: `Go to ${n.label}`, hint: "Section", Icon: FiArrowRight, run: () => goTo(n.id) })),
      { id: "resume", label: "Download resume (PDF)", hint: "Action", Icon: FiDownload, run: () => { const a = document.createElement("a"); a.href = profile.resume; a.download = profile.resumeFile; a.click(); } },
      { id: "email", label: "Copy email address", hint: profile.email, Icon: FiCopy, run: () => navigator.clipboard && navigator.clipboard.writeText(profile.email) },
      { id: "linkedin", label: "Open LinkedIn", hint: "External", Icon: FiExternalLink, run: () => window.open(profile.socials.linkedin, "_blank", "noopener") },
      { id: "github", label: "Open GitHub", hint: "External", Icon: FiExternalLink, run: () => window.open(profile.socials.github, "_blank", "noopener") },
    ];
    const q = query.trim().toLowerCase();
    return q ? list.filter((i) => i.label.toLowerCase().includes(q)) : list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setIndex(0);
      setTimeout(() => inputRef.current && inputRef.current.focus(), 30);
    }
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  const choose = (item) => {
    if (!item) return;
    onClose();
    setTimeout(item.run, 120);
  };

  const onKey = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setIndex((i) => Math.min(i + 1, items.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setIndex((i) => Math.max(i - 1, 0)); }
    else if (e.key === "Enter") { e.preventDefault(); choose(items[index]); }
    else if (e.key === "Escape") onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="palette" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} onMouseDown={onClose}>
          <motion.div
            className="palette__box"
            role="dialog"
            aria-modal="true"
            aria-label="Quick jump"
            initial={{ y: -12, scale: 0.98, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <input ref={inputRef} value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={onKey} placeholder="Jump to a section or run an action…" aria-label="Search commands" />
            <ul>
              {items.map((item, i) => (
                <li key={item.id}>
                  <button className={i === index ? "is-active" : ""} onMouseEnter={() => setIndex(i)} onClick={() => choose(item)}>
                    <item.Icon aria-hidden="true" />
                    <span>{item.label}</span>
                    <em>{item.hint}</em>
                  </button>
                </li>
              ))}
              {!items.length && <li className="palette__empty">No matches</li>}
            </ul>
            <footer><span>↑↓ navigate</span><span>↵ select</span><span>esc close</span></footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
