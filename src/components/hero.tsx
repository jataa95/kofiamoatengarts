"use client";

import Image from "next/image";
import { useState } from "react";
import { heroWalls, work, type Slug } from "@/data/works";
import { useGallery } from "./gallery";

export function Hero() {
  const [slug, setSlug] = useState<Slug>(heroWalls[0]);
  const { open } = useGallery();
  const current = work(slug);

  return (
    <section id="top" className="hero" data-ink={current.ink} style={{ backgroundColor: current.wall }}>
      <nav className="nav" aria-label="Main">
        <a href="#works">Works</a>
        <a href="#denim">Denim</a>
        <a href="#artist">Artist</a>
        <a href="#index">Index</a>
        <a href="#enquire">Enquire</a>
      </nav>
      <h1><span>Kofi</span> <span>Amoateng</span></h1>
      <button type="button" className="hero__stage" onClick={() => open(slug)} aria-label={`View ${current.title}`}>
        {heroWalls.map((s, i) => {
          const w = work(s);
          return (
            <Image key={s} src={`/works/${s}.webp`} alt={s === slug ? w.alt : ""} aria-hidden={s !== slug} data-on={s === slug} width={w.w} height={w.h} preload={i === 0} loading={i === 0 ? undefined : "lazy"} />
          );
        })}
      </button>
      <div className="hero__foot">
        <p>Charcoal figures on walls of pure colour. Painted in Accra, Ghana.</p>
        <fieldset className="swatches">
          <legend>Pick a wall</legend>
          {heroWalls.map((s) => (
            <label key={s} style={{ backgroundColor: work(s).wall }} title={work(s).title}>
              <input type="radio" name="wall" value={s} checked={s === slug} onChange={() => setSlug(s)} aria-label={work(s).title} />
            </label>
          ))}
        </fieldset>
        <p className="hero__title" aria-live="polite">{current.title}</p>
      </div>
    </section>
  );
}
