"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/content/profile";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#story", label: "Story" },
  { href: "/#contact", label: "Contact" },
];

/**
 * Sticky nav. It turns light-on-dark whenever it sits over a section marked
 * `data-nav="dark"` (hero, story, contact, footer), so it reads on both tones.
 */
export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(pathname === "/");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const probe = 32; // roughly the nav's vertical centre
      const darkNow = Array.from(document.querySelectorAll<HTMLElement>('[data-nav="dark"]')).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= probe && r.bottom >= probe;
      });
      setDark(darkNow);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const onDark = dark && !open;
  const bar = !scrolled
    ? "border-transparent"
    : onDark
      ? "bg-void/70 backdrop-blur-md border-white/[0.06]"
      : "bg-paper/85 backdrop-blur-md border-line";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${bar}`}>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8" aria-label="Primary">
        <Link
          href="/"
          className={`relative z-50 font-display text-lg font-extrabold tracking-tight transition-colors ${
            onDark ? "text-paper" : "text-ink"
          }`}
          onClick={() => setOpen(false)}
        >
          Abhigna<span className={onDark ? "text-mint" : "text-green"}>.</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`link-underline text-sm font-medium transition-colors ${
                  onDark ? "text-paper/70 hover:text-paper" : "text-ink-soft hover:text-ink"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={profile.resumeHref}
              target="_blank"
              rel="noreferrer"
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 ${
                onDark ? "bg-paper text-ink" : "bg-ink text-paper"
              }`}
            >
              Résumé
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          className="relative z-50 flex h-10 w-10 items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-4 w-6">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={`absolute left-0 block h-0.5 w-6 transition-all duration-300 ${onDark ? "bg-paper" : "bg-ink"} ${
                  i === 0
                    ? open
                      ? "top-1/2 -translate-y-1/2 rotate-45"
                      : "top-0"
                    : i === 1
                      ? `top-1/2 -translate-y-1/2 ${open ? "opacity-0" : "opacity-100"}`
                      : open
                        ? "top-1/2 -translate-y-1/2 -rotate-45"
                        : "bottom-0"
                }`}
              />
            ))}
          </span>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-paper transition-opacity duration-300 md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ul className="flex h-full flex-col justify-center gap-2 px-8">
          {[...links, { href: profile.resumeHref, label: "Résumé" }].map((l, i) => (
            <li key={l.href} className="border-b border-line">
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-display font-condensed block py-4 text-5xl font-[850] text-ink"
                {...(l.label === "Résumé" ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                <span className="mr-4 font-mono text-sm font-normal text-faint">0{i + 1}</span>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
