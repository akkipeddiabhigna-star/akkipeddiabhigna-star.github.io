import Image from "next/image";
import { story, type StoryChapter } from "@/content/story";
import { Reveal } from "@/components/reveal";

/** Dark "How I got here" block: chapters on the left, a collage on the right. */
export function Story() {
  return (
    <section id="story" data-nav="dark" className="scroll-mt-16 bg-void text-paper">
      <div className="fade-to-void h-44 sm:h-60" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-5 pb-12 pt-10 sm:px-8 sm:pt-16">
        <Reveal>
          <h2 className="font-display font-condensed text-[length:var(--text-display)] font-[850] leading-[0.92]">
            How I got here
          </h2>
        </Reveal>

        <div className="mt-6">
          {story.map((ch, i) => (
            <article
              key={ch.title}
              className={`grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16 ${
                i > 0 ? "border-t border-white/[0.07]" : ""
              }`}
            >
              <Reveal>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-mint">{ch.kicker}</p>
                <h3 className="font-display font-condensed mt-3 text-4xl font-[850] leading-none sm:text-5xl">
                  {ch.title}
                </h3>
                <div className="mt-6 max-w-md space-y-4 text-[0.98rem] leading-relaxed text-paper/65">
                  {ch.paragraphs.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={100}>
                <Collage chapter={ch} />
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Collage({ chapter }: { chapter: StoryChapter }) {
  if (chapter.collage === "photos" && chapter.photos?.length) {
    const spots = [
      "left-[2%] top-[6%] w-[44%] -rotate-[6deg] z-10",
      "left-[30%] top-[22%] w-[42%] rotate-[4deg] z-20",
      "right-[2%] top-[2%] w-[38%] rotate-[9deg] z-0",
    ];
    return (
      <div className="relative mx-auto aspect-[5/4] w-full max-w-lg">
        {chapter.photos.slice(0, 3).map((ph, i) => (
          <figure
            key={ph.src}
            className={`absolute rounded-md bg-white p-2 pb-8 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.95)] ${spots[i]}`}
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-[3px]">
              <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 1024px) 240px, 45vw" className="object-cover" />
            </div>
            {ph.caption && (
              <figcaption className="absolute inset-x-0 bottom-2 text-center font-mono text-[0.68rem] text-ink-soft">
                {ph.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    );
  }

  if (chapter.collage === "models") {
    return (
      <div className="relative mx-auto aspect-[5/4] w-full max-w-lg">
        {/* Forecast chart card */}
        <div className="absolute left-[2%] top-[8%] w-[66%] -rotate-[4deg] rounded-xl border border-white/10 bg-void-2 p-4 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.95)]">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-paper/50">Trade-flow forecast</p>
          <svg viewBox="0 0 200 90" className="mt-3 w-full">
            {[20, 45, 70].map((y) => (
              <line key={y} x1="0" x2="200" y1={y} y2={y} stroke="rgba(255,255,255,0.06)" />
            ))}
            <path d="M0 70 L20 62 L40 66 L60 50 L80 54 L100 40 L120 44" fill="none" stroke="var(--color-paper)" strokeOpacity="0.7" strokeWidth="1.6" />
            <path d="M120 44 L140 36 L160 38 L180 26 L200 22" fill="none" stroke="var(--color-mint)" strokeWidth="1.8" strokeDasharray="4 4" />
            <path d="M120 44 L140 28 L160 26 L180 12 L200 6 L200 38 L180 40 L160 50 L140 46 Z" fill="var(--color-mint)" fillOpacity="0.1" />
          </svg>
          <p className="mt-2 font-display text-2xl font-[850] text-paper">80% <span className="text-sm font-normal text-paper/50">out-of-sample</span></p>
        </div>
        {/* Sentiment card */}
        <div className="absolute bottom-[4%] right-[2%] w-[56%] rotate-[5deg] rounded-xl bg-paper p-4 text-ink shadow-[0_30px_60px_-24px_rgba(0,0,0,0.95)]">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-faint">News sentiment</p>
          <div className="mt-3 space-y-2">
            {[
              ["Trade", "w-[78%]", "bg-green"],
              ["Rates", "w-[46%]", "bg-indigo"],
              ["Energy", "w-[62%]", "bg-sky"],
            ].map(([k, w, c]) => (
              <div key={k} className="flex items-center gap-2">
                <span className="w-12 font-mono text-[0.62rem] text-muted">{k}</span>
                <span className="h-2 flex-1 rounded-full bg-cloud-2">
                  <span className={`block h-2 rounded-full ${w} ${c}`} />
                </span>
              </div>
            ))}
          </div>
          <p className="mt-3 font-display text-xl font-[850]">10,000+ <span className="text-sm font-normal text-muted">articles</span></p>
        </div>
        {/* Chip */}
        <span className="pill-3d font-display font-condensed absolute right-[8%] top-[6%] rotate-[8deg] rounded-xl bg-butter px-3 py-1 text-xl font-[850] text-[#3b3714]">
          SGD ~97%
        </span>
      </div>
    );
  }

  // "desk": financial-statement sheet + ticker card
  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-lg">
      <div className="absolute left-[4%] top-[6%] w-[62%] -rotate-[5deg] rounded-lg bg-paper p-4 text-ink shadow-[0_30px_60px_-24px_rgba(0,0,0,0.95)]">
        <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-faint">Income statement · FY</p>
        <table className="mt-3 w-full font-mono text-[0.68rem]">
          <tbody>
            {[
              ["Revenue", "1,240"],
              ["COGS", "(612)"],
              ["Gross profit", "628"],
              ["Opex", "(301)"],
              ["EBIT", "327"],
            ].map(([k, v], i) => (
              <tr key={k} className={i === 4 ? "border-t border-ink/30 font-semibold" : ""}>
                <td className="py-1">{k}</td>
                <td className="py-1 text-right">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="absolute bottom-[6%] right-[4%] w-[50%] rotate-[6deg] rounded-xl border border-white/10 bg-void-2 p-4 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.95)]">
        <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-paper/50">Companies / week</p>
        <p className="font-display font-condensed mt-1 text-5xl font-[850] text-paper">400+</p>
        <svg viewBox="0 0 120 24" className="mt-2 w-full">
          <path d="M0 18 L15 14 L30 16 L45 9 L60 12 L75 6 L90 8 L105 3 L120 5" fill="none" stroke="var(--color-mint)" strokeWidth="1.6" />
        </svg>
      </div>
      <span className="pill-3d font-display font-condensed absolute right-[10%] top-[10%] -rotate-[6deg] rounded-xl bg-mint px-3 py-1 text-xl font-[850] text-[#0f3b2c]">
        Excel + Python
      </span>
    </div>
  );
}
