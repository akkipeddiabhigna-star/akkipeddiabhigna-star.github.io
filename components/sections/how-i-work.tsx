"use client";

import { useState } from "react";
import { capabilities } from "@/content/experience";
import { Reveal } from "@/components/reveal";

/**
 * "How I work": an accordion of capabilities beside a brushed-metal dial.
 * Choosing an item turns the dial to that position.
 */
export function HowIWork() {
  const [active, setActive] = useState(0);
  const n = capabilities.length;
  // Spread positions across a 270° sweep, from -135° (first) to +135° (last).
  const angle = -135 + (270 / Math.max(n - 1, 1)) * active;

  return (
    <section id="how" className="scroll-mt-24 border-t border-line bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <h2 className="font-display font-condensed text-[length:var(--text-section)] font-[850] leading-[0.95] text-ink">
            How I move the numbers
          </h2>
        </Reveal>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <ul className="divide-y divide-line border-y border-line">
            {capabilities.map((c, i) => {
              const open = i === active;
              return (
                <li key={c.title}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className={`font-mono text-xs ${open ? "text-green" : "text-faint"}`}>
                        0{i + 1}
                      </span>
                      <span className={`text-lg font-semibold ${open ? "text-ink" : "text-ink-soft"}`}>
                        {c.title}
                      </span>
                    </span>
                    <span
                      className={`text-xl leading-none text-muted transition-transform duration-300 ${open ? "rotate-45" : ""}`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-400 ease-[var(--ease-out-soft)] ${
                      open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-lg pb-3 pl-8 text-[0.975rem] leading-relaxed text-muted">{c.detail}</p>
                      <ul className="flex flex-wrap gap-2 pb-5 pl-8">
                        {c.tools.map((t) => (
                          <li
                            key={t}
                            className="rounded-full border border-line-strong bg-white px-3 py-1 font-mono text-xs text-ink-soft"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <Dial angle={angle} count={n} active={active} onPick={setActive} />
        </div>
      </div>
    </section>
  );
}

function Dial({
  angle,
  count,
  active,
  onPick,
}: {
  angle: number;
  count: number;
  active: number;
  onPick: (i: number) => void;
}) {
  const ticks = Array.from({ length: 61 }, (_, i) => -135 + i * 4.5);
  const stops = Array.from({ length: count }, (_, i) => -135 + (270 / Math.max(count - 1, 1)) * i);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[22rem]" aria-hidden="true">
      {/* Tick ring */}
      <svg viewBox="-100 -100 200 200" className="absolute inset-0 h-full w-full">
        {ticks.map((t) => {
          const r = (t * Math.PI) / 180;
          const major = stops.some((s) => Math.abs(s - t) < 0.01);
          const r1 = major ? 86 : 89;
          return (
            <line
              key={t}
              x1={Math.sin(r) * r1}
              y1={-Math.cos(r) * r1}
              x2={Math.sin(r) * 95}
              y2={-Math.cos(r) * 95}
              stroke={major ? "var(--color-ink-soft)" : "var(--color-line-strong)"}
              strokeWidth={major ? 1.2 : 0.6}
            />
          );
        })}
      </svg>
      {/* Position numbers — clickable shortcuts */}
      {stops.map((s, i) => {
        const r = (s * Math.PI) / 180;
        return (
          <button
            key={s}
            type="button"
            tabIndex={-1}
            onClick={() => onPick(i)}
            className={`absolute -translate-x-1/2 -translate-y-1/2 font-mono text-[0.7rem] transition-colors ${
              i === active ? "text-green" : "text-faint hover:text-ink"
            }`}
            style={{ left: `${50 + Math.sin(r) * 51}%`, top: `${50 - Math.cos(r) * 51}%` }}
          >
            {i + 1}
          </button>
        );
      })}
      {/* Knob */}
      <div className="absolute inset-[14%] rounded-full bg-[#1c1c1a] p-[5%] shadow-[0_30px_50px_-20px_rgba(23,22,15,0.6),0_8px_18px_-8px_rgba(23,22,15,0.5)]">
        <div
          className="relative h-full w-full rounded-full transition-transform duration-700 ease-[var(--ease-out-soft)]"
          style={{
            transform: `rotate(${angle}deg)`,
            background:
              "conic-gradient(from 0deg, #f4f4f2, #9c9c98, #ececea, #8a8a86, #f4f4f2, #a3a39f, #e8e8e5, #8e8e8a, #f4f4f2)",
            boxShadow: "inset 0 2px 6px rgba(255,255,255,0.6), inset 0 -6px 12px rgba(0,0,0,0.25)",
          }}
        >
          <span className="absolute left-1/2 top-[7%] h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-green-bright shadow-[0_0_10px_rgba(47,156,99,0.9)]" />
        </div>
      </div>
    </div>
  );
}
