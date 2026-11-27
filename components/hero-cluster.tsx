"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { profile } from "@/content/profile";

/**
 * The hero's personality cluster: a tilted headshot "polaroid", a focus-areas
 * card, and an availability chip. Objects drift very slightly with the pointer
 * for a tactile, hand-made feel — disabled under reduced-motion.
 */
export function HeroCluster() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = (e.clientX - cx) / r.width;
        const dy = (e.clientY - cy) / r.height;
        el.style.setProperty("--px", `${dx * 10}px`);
        el.style.setProperty("--py", `${dy * 10}px`);
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="relative mx-auto h-[440px] w-full max-w-sm sm:h-[500px] lg:mx-0">
      {/* Focus-areas card — top-right, fully legible */}
      <div
        className="absolute right-0 top-0 w-56 rotate-3 rounded-2xl border border-line-strong bg-paper-2 p-5 shadow-[0_18px_50px_-24px_rgba(23,22,15,0.55)] sm:w-64"
        style={{ transform: "rotate(3deg) translate(var(--px,0), var(--py,0))" }}
      >
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-faint">
          What I work on
        </p>
        <ul className="mt-3 space-y-2.5">
          {profile.focus.map((f, i) => (
            <li key={f} className="flex items-center gap-2.5 text-sm font-semibold text-ink">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{
                  background: [
                    "var(--color-green)",
                    "var(--color-green-bright)",
                    "var(--color-blue-deep)",
                    "var(--color-ink)",
                  ][i % 4],
                }}
              />
              {f}
            </li>
          ))}
        </ul>
      </div>

      {/* Headshot polaroid — bottom-left, the anchor of the cluster */}
      <figure
        className="absolute bottom-0 left-0 w-48 rotate-[-5deg] rounded-[10px] border border-line-strong bg-white p-2 pb-8 shadow-[0_26px_60px_-26px_rgba(23,22,15,0.7)] sm:w-56"
        style={{ transform: "rotate(-5deg) translate(calc(var(--px,0) * 1.6), calc(var(--py,0) * 1.6))" }}
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-[4px]">
          <Image
            src="/headshot.jpg"
            alt={`${profile.name}, ${profile.role}`}
            fill
            sizes="240px"
            className="object-cover"
            priority
          />
        </div>
        <figcaption className="absolute inset-x-0 bottom-2 text-center font-mono text-[0.7rem] text-ink-soft">
          Irvine, CA
        </figcaption>
      </figure>

      {/* Availability chip — bottom-right, near the photo */}
      <div
        className="absolute bottom-16 right-2 rotate-[4deg] rounded-full bg-ink px-4 py-2 shadow-[0_14px_34px_-14px_rgba(23,22,15,0.8)]"
        style={{ transform: "rotate(4deg) translate(calc(var(--px,0) * 0.6), calc(var(--py,0) * 0.6))" }}
      >
        <span className="flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-paper">
          <span className="h-1.5 w-1.5 rounded-full bg-green-bright" />
          Open to roles
        </span>
      </div>
    </div>
  );
}
