import React, { useEffect, useRef, useState } from "react";
import { FiPlay } from "react-icons/fi";

/**
 * Illustrative, fully scripted walkthrough of a RAG request.
 * No model is called and the "documents" are made-up samples.
 */
const SAMPLES = [
  {
    q: "How long can a cloud resource sit idle?",
    chunks: [
      { src: "cloud-policy.pdf · p.4", score: 0.91, text: "Resources idle for more than 14 days must be tagged with an owner or shut down." },
      { src: "cloud-policy.pdf · p.7", score: 0.84, text: "Exceptions require written approval from the platform lead." },
      { src: "onboarding.md", score: 0.62, text: "Tag every resource with owner, team and cost-centre." },
    ],
    answer: "Idle resources must be tagged with an owner or shut down after 14 days [1]. Anything longer needs written approval from the platform lead [2].",
  },
  {
    q: "Who approves a policy exception?",
    chunks: [
      { src: "cloud-policy.pdf · p.7", score: 0.93, text: "Exceptions require written approval from the platform lead." },
      { src: "governance.pdf · p.2", score: 0.78, text: "Approvals are logged in the change register within one working day." },
      { src: "cloud-policy.pdf · p.4", score: 0.55, text: "Resources idle for more than 14 days must be tagged or shut down." },
    ],
    answer: "The platform lead approves exceptions in writing [1], and the approval is logged in the change register within one working day [2].",
  },
];

const STEPS = ["Embed query", "Vector search", "Build context", "Stream answer"];

export default function RagDemo() {
  const [sample, setSample] = useState(0);
  const [step, setStep] = useState(-1); // -1 idle, 0..3 running, 4 done
  const [typed, setTyped] = useState("");
  const timers = useRef([]);

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clear, []);

  const run = (i) => {
    clear();
    setSample(i);
    setTyped("");
    setStep(0);
    const at = (ms, fn) => timers.current.push(setTimeout(fn, ms));
    at(650, () => setStep(1));
    at(1400, () => setStep(2));
    at(2100, () => {
      setStep(3);
      const text = SAMPLES[i].answer;
      let n = 0;
      const tick = () => {
        n += 2;
        setTyped(text.slice(0, n));
        if (n < text.length) timers.current.push(setTimeout(tick, 18));
        else setStep(4);
      };
      tick();
    });
  };

  const s = SAMPLES[sample];
  const showChunks = step >= 1;

  return (
    <div className="rag" aria-live="polite">
      <div className="rag__head">
        <strong>Try the pipeline</strong>
        <span className="rag__note">Illustrative simulation · scripted, no live model or real documents</span>
      </div>

      <div className="rag__questions">
        {SAMPLES.map((x, i) => (
          <button key={i} className={`rag__q${step >= 0 && sample === i ? " is-on" : ""}`} onClick={() => run(i)}>
            <FiPlay aria-hidden="true" /> {x.q}
          </button>
        ))}
      </div>

      <ol className="rag__steps">
        {STEPS.map((label, i) => (
          <li key={label} className={step > i || step === 4 ? "is-done" : step === i ? "is-now" : ""}>
            <span>{i + 1}</span>{label}
          </li>
        ))}
      </ol>

      <div className="rag__panes">
        <div className="rag__pane">
          <span className="rag__label">Retrieved context (top-3)</span>
          {showChunks ? (
            <ul>
              {s.chunks.map((c, i) => (
                <li key={i} style={{ animationDelay: `${i * 90}ms` }}>
                  <div><b>[{i + 1}]</b> <em>{c.src}</em><i>{c.score.toFixed(2)}</i></div>
                  <p>{c.text}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="rag__empty">Pick a question to run the pipeline.</p>
          )}
        </div>
        <div className="rag__pane">
          <span className="rag__label">Grounded answer</span>
          <p className="rag__answer">{typed || <span className="rag__empty">Waiting…</span>}{step === 3 && <span className="rag__caret" />}</p>
        </div>
      </div>
    </div>
  );
}
