"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { profile } from "@/content/profile";

/**
 * Three tilted "glass" cards under the hero name. Each one is a door into a
 * section below: what I model → work, how I got here → story, off-screen →
 * story photos. Cards drift a few pixels with the pointer (desktop only,
 * disabled under reduced motion).
 */
export function HeroCards() {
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
        el.style.setProperty("--px", `${((e.clientX - (r.left + r.width / 2)) / r.width) * 14}px`);
        el.style.setProperty("--py", `${((e.clientY - (r.top + r.height / 2)) / r.height) * 14}px`);
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="relative mx-auto flex max-w-sm flex-col items-center gap-0 sm:max-w-none sm:flex-row sm:items-start sm:justify-center sm:gap-0"
    >
      <Card
        label="What I model"
        href="/#work"
        className="z-10 sm:mt-6"
        rotate={-2}
        depth={0.6}
      >
        <div className="relative h-full">
          {(
            [
              ["Churn", "bg-mint text-[#0f3b2c]", "-rotate-[8deg] left-[16%] top-[14%]"],
              ["Uplift", "bg-sky text-[#132b40]", "rotate-[3deg] left-[6%] top-[33%]"],
              ["Targeting", "bg-indigo text-white", "-rotate-[6deg] left-[20%] top-[52%]"],
              ["Agentic AI", "bg-butter text-[#3b3714]", "rotate-[5deg] left-[34%] top-[71%]"],
            ] as const
          ).map(([label, color, pos]) => (
            <span
              key={label}
              className={`pill-3d font-display font-condensed absolute whitespace-nowrap rounded-2xl px-4 py-1.5 text-[1.65rem] font-[850] leading-none sm:text-[1.9rem] ${color} ${pos}`}
            >
              {label}
            </span>
          ))}
        </div>
      </Card>

      <Card
        label="How I got here"
        href="/#story"
        className="z-20 -mt-3 sm:-ml-6 sm:mt-0"
        rotate={-5}
        depth={1}
      >
        <div className="relative h-full">
          {/* Route line: Hyderabad → San Diego */}
          <svg viewBox="0 0 260 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <ellipse cx="130" cy="108" rx="96" ry="62" fill="none" stroke="rgba(255,255,255,0.12)" />
            <ellipse cx="148" cy="96" rx="48" ry="74" fill="none" stroke="rgba(255,255,255,0.08)" />
            <path d="M40 160 C 90 60, 170 60, 222 54" fill="none" stroke="var(--color-mint)" strokeWidth="1.5" strokeDasharray="3 5" />
            <circle cx="40" cy="160" r="4" fill="var(--color-mint)" />
            <circle cx="222" cy="54" r="4" fill="var(--color-sky)" />
          </svg>
          <span className="absolute bottom-[6%] left-[4%] font-mono text-[0.62rem] uppercase tracking-[0.14em] text-paper/55">
            Hyderabad
          </span>
          <span className="absolute right-[2%] top-[4%] font-mono text-[0.62rem] uppercase tracking-[0.14em] text-paper/55">
            San Diego
          </span>
          <figure className="absolute left-1/2 top-1/2 w-[42%] -translate-x-1/2 -translate-y-1/2 rotate-[6deg] rounded-md bg-white p-1.5 pb-5 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.9)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[3px]">
              <Image src="/headshot.jpg" alt={profile.name} fill sizes="140px" className="object-cover" priority />
            </div>
          </figure>
        </div>
      </Card>

      <Card
        label="Life off-screen"
        href="/#story"
        className="z-10 -mt-3 sm:-ml-6 sm:mt-10"
        rotate={6}
        depth={0.8}
      >
        <div className="relative h-full">
          <figure className="absolute left-[6%] top-[10%] w-[52%] -rotate-[5deg] rounded-md bg-white p-1.5 pb-6 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.9)]">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[3px]">
              <Image src="/world/photo-2.jpg" alt="In Yosemite Valley" fill sizes="160px" className="object-cover" />
            </div>
            <figcaption className="absolute inset-x-0 bottom-1 text-center font-mono text-[0.6rem] text-ink-soft">
              Yosemite
            </figcaption>
          </figure>
          <figure className="absolute right-[4%] top-[30%] w-[46%] rotate-[8deg] rounded-md bg-white p-1.5 pb-6 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.9)]">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[3px]">
              <Image src="/world/photo-4.jpg" alt="In Death Valley" fill sizes="140px" className="object-cover" />
            </div>
            <figcaption className="absolute inset-x-0 bottom-1 text-center font-mono text-[0.6rem] text-ink-soft">
              Death Valley
            </figcaption>
          </figure>
        </div>
      </Card>
    </div>
  );
}

function Card({
  label,
  href,
  rotate,
  depth,
  className = "",
  children,
}: {
  label: string;
  href: string;
  rotate: number;
  depth: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`glass-card group relative block w-[19rem] shrink-0 rounded-2xl transition-[filter] duration-300 hover:brightness-125 sm:w-[17rem] lg:w-[19.5rem] ${className}`}
      style={{
        transform: `rotate(${rotate}deg) translate(calc(var(--px,0px) * ${depth}), calc(var(--py,0px) * ${depth}))`,
      }}
    >
      <p className="border-b border-white/[0.07] px-4 py-3 text-sm font-medium text-paper/85">{label}</p>
      <div className="aspect-[13/10] p-3">{children}</div>
    </Link>
  );
}
