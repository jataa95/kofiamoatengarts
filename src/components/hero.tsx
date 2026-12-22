"use client";

import Image from "next/image";
import { useState } from "react";
import { heroWalls, work, type Slug } from "@/data/works";
import { useGallery } from "./gallery";

/**
 * A full-width row of strips, one per painting. The open strip shows the whole
 * painting and lends its colour to the wall; the others show a slice of theirs.
 */
export function Hero() {
  const [slug, setSlug] = useState<Slug>(heroWalls[0].slug);
  const { open } = useGallery();
  const current = work(slug);

  return (
    <section id="top" className="hero" data-ink={current.ink} style={{ backgroundColor: current.wall }}>
      <h1>Kofi Amoateng</h1>
      <div className="hero__line">
        <p>Charcoal figures on walls of pure colour, painted in Accra, Ghana.</p>
        <p className="hero__title" aria-live="polite">{current.title}</p>
      </div>
      <div className="frieze">
        {heroWalls.map(({ slug: s, face }, i) => {
          const w = work(s);
          return (
            <button
              key={s}
              type="button"
              data-open={s === slug}
              aria-label={`View ${w.title}`}
              style={{ "--r": w.w / w.h, "--i": i, "--face": face, backgroundColor: w.wall } as React.CSSProperties}
              onPointerEnter={(e) => { if (e.pointerType === "mouse") setSlug(s); }}
              onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setSlug(s); }}
              onClick={() => (s === slug ? open(s) : setSlug(s))}
            >
              <Image src={`/works/${s}.webp`} alt="" width={w.w} height={w.h} loading="eager" fetchPriority={i === 0 ? "high" : "auto"} />
            </button>
          );
        })}
      </div>
    </section>
  );
}
