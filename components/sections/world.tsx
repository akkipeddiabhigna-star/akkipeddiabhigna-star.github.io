import Image from "next/image";
import { worldPhotos } from "@/content/gallery";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

// Gentle, deterministic tilts so the collage feels hand-placed, not gridded.
const TILTS = ["-2.5deg", "1.5deg", "-1deg", "2deg", "-1.75deg", "1.25deg", "-2deg", "1.75deg", "-1.25deg"];

export function World() {
  // Nothing half-finished ships: hide the section until there are enough photos.
  if (worldPhotos.length < 3) return null;

  return (
    <section id="world" className="scroll-mt-24 border-t border-line bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow="Off the clock"
          title="What my world looks like"
          intro="The analyst brain doesn't switch off — it just points at other things."
        />

        <div className="mt-12 gap-4 [column-fill:balance] columns-2 sm:columns-3 lg:gap-6">
          {worldPhotos.map((photo, i) => (
            <Reveal key={`${photo.src}-${i}`} delay={(i % 3) * 60}>
              <figure
                className="mb-4 break-inside-avoid lg:mb-6"
                style={{ transform: `rotate(${TILTS[i % TILTS.length]})` }}
              >
                <div
                  className="relative overflow-hidden rounded-xl border border-line-strong bg-paper-2 shadow-[0_18px_50px_-30px_rgba(23,22,15,0.5)]"
                  style={{ aspectRatio: photo.aspect ?? "4/5" }}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 360px"
                    className="object-cover transition-transform duration-500 ease-[var(--ease-out-soft)] hover:scale-[1.04]"
                  />
                </div>
                {photo.caption && (
                  <figcaption className="mt-2 px-1 font-mono text-xs text-faint">
                    {photo.caption}
                  </figcaption>
                )}
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
