"use client";

import { useEffect, useState } from "react";

/** Stages of the OSCAR scale, paraphrased from Byrne & Sarpong, JBJS Reviews 2026 (Table 2). */
const STAGES = [
  { name: "Concept & development", text: "The clinical problem and outcome are defined, and a model is trained on a representative, well-described data set." },
  { name: "Internally validated", text: "Tested on held-out data from a single institution, with discrimination and calibration reported." },
  { name: "Externally validated", text: "Performance holds up in an independent cohort — another institution, imaging protocol, implant system or surgeon group." },
  { name: "Early clinical evaluation", text: "Used live, at small scale, by real clinicians on real patients, with usability, override rates and safety tracked." },
  { name: "Comparative clinical validation", text: "A prospective, ideally randomized comparison shows an effect on decisions, workflow or patient outcomes — not just accuracy." },
  { name: "Regulated deployment & surveillance", text: "Routine multisite use with monitoring for performance drift, periodic revalidation and equity auditing." },
];

/** Interactive staircase of the six OSCAR stages; cycles on its own until clicked. */
export function OscarScale() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % STAGES.length), 3200);
    return () => window.clearInterval(id);
  }, [auto]);
  const s = STAGES[active];
  return (
    <figure>
      <div className="flex h-40 items-end gap-1.5" role="group" aria-label="OSCAR stages 0 to 5">
        {STAGES.map((st, i) => (
          <button
            key={st.name}
            type="button"
            onClick={() => { setActive(i); setAuto(false); }}
            onMouseEnter={() => { setActive(i); setAuto(false); }}
            aria-pressed={i === active}
            aria-label={`Stage ${i}: ${st.name}`}
            className={`group relative flex-1 transition-all duration-500 ${i <= active ? "bg-copper-light" : "bg-paper/15 hover:bg-paper/30"}`}
            style={{ height: `${22 + i * 15.6}%` }}
          >
            <span className={`absolute inset-x-0 top-2 text-center font-serif text-xl ${i <= active ? "text-ink" : "text-paper/70"}`}>{i}</span>
          </button>
        ))}
      </div>
      <div className="mt-5 min-h-[7.5rem]" aria-live="polite">
        <p className="text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-copper-light">Stage {active} · {s.name}</p>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-paper-text/85">{s.text}</p>
      </div>
      <figcaption className="mt-3 text-xs text-paper-text/55">
        At every stage OSCAR asks for technical, clinical, and governance &amp; equity evidence. Even a model with an AUC of 0.95 on internal data is still stage 1. Adapted from Table 2 of the paper.
      </figcaption>
    </figure>
  );
}
