"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { work, works, type Slug, type Work } from "@/data/works";

type Gallery = {
  open: (slug: Slug) => void;
  subject: string;
  setSubject: (title: string) => void;
};

const GalleryContext = createContext<Gallery | null>(null);

export function useGallery() {
  const value = useContext(GalleryContext);
  if (!value) throw new Error("useGallery must be used inside GalleryProvider");
  return value;
}

export function GalleryProvider({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [subject, setSubject] = useState("");
  const current: Work = works[index];

  const open = useCallback((slug: Slug) => {
    setIndex(works.findIndex((w) => w.slug === slug));
    dialog.current?.showModal();
  }, []);

  const step = (by: number) => setIndex((i) => (i + by + works.length) % works.length);

  const enquire = () => {
    setSubject(current.title);
    dialog.current?.close();
    document.getElementById("enquire")?.scrollIntoView();
  };

  return (
    <GalleryContext value={{ open, subject, setSubject }}>
      {children}
      <dialog
        ref={dialog}
        className="viewer"
        data-ink={current.ink}
        style={{ backgroundColor: current.wall }}
        aria-label={current.title}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        <div className="viewer__stage">
          <Image key={current.slug} src={`/works/${current.slug}.webp`} alt={current.alt} width={current.w} height={current.h} loading="eager" />
        </div>
        <div className="viewer__label">
          <div aria-live="polite">
            <h2>{current.title}</h2>
            <p>{[current.medium, current.size, current.year].filter(Boolean).join(", ")}</p>
            {current.note && <p className="viewer__note">“{current.note}”</p>}
          </div>
          <div className="viewer__actions">
            <button type="button" className="button" onClick={enquire}>Ask about this work</button>
            <button type="button" className="button button--quiet" onClick={() => step(-1)}>Previous</button>
            <button type="button" className="button button--quiet" onClick={() => step(1)}>Next</button>
          </div>
        </div>
        <button type="button" className="viewer__close button button--quiet" onClick={() => dialog.current?.close()}>Close</button>
      </dialog>
    </GalleryContext>
  );
}

/** A painting on the wall. Opens the viewer. */
export function Painting({ slug, caption = true, eager = false }: { slug: Slug; caption?: boolean; eager?: boolean }) {
  const { open } = useGallery();
  const w = work(slug);
  return (
    <figure className="painting" style={{ "--r": w.w / w.h } as React.CSSProperties}>
      <button type="button" onClick={() => open(slug)} aria-label={`View ${w.title}`}>
        <Image src={`/works/${slug}.webp`} alt={w.alt} width={w.w} height={w.h} loading={eager ? "eager" : "lazy"} />
      </button>
      {caption && (
        <figcaption>
          <strong>{w.title}</strong>
          <span>{[w.medium, w.size].filter(Boolean).join(", ") || w.year}</span>
        </figcaption>
      )}
    </figure>
  );
}

const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/**
 * A row of paintings that travels sideways as the page scrolls. The wall blends
 * from one painting's ground to the next. On small screens, and when reduced
 * motion is set, it is a plain swipeable row with the same colour change.
 */
export function MovingWall({ slugs, children }: { slugs: Slug[]; children: React.ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = section.current!, v = view.current!, t = track.current!;
    const items = Array.from(t.querySelectorAll<HTMLElement>(".painting"));
    const walls = slugs.map((x) => channels(work(x).wall));
    const media = window.matchMedia("(min-width: 900px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)");
    let travel = 0;
    let frame = 0;

    const paint = () => {
      frame = 0;
      const pinned = media.matches;
      const x = pinned ? Math.min(travel, Math.max(0, -s.getBoundingClientRect().top)) : v.scrollLeft;
      t.style.transform = pinned ? `translate3d(${-x}px,0,0)` : "";
      const middle = x + v.clientWidth / 2;
      const centres = items.map((el) => el.offsetLeft + el.offsetWidth / 2);
      let i = centres.findIndex((c) => c > middle);
      if (i === -1) i = centres.length;
      const a = walls[Math.max(0, i - 1)], b = walls[Math.min(walls.length - 1, i)];
      const from = centres[i - 1], to = centres[i];
      const k = from === undefined || to === undefined ? 0 : (middle - from) / (to - from);
      s.style.backgroundColor = `rgb(${a.map((c, n) => Math.round(c + (b[n] - c) * k)).join(" ")})`;
    };
    const queue = () => { frame ||= requestAnimationFrame(paint); };
    const measure = () => {
      s.dataset.pinned = String(media.matches);
      travel = Math.max(0, t.scrollWidth - v.clientWidth);
      s.style.height = media.matches ? `${window.innerHeight + travel}px` : "";
      queue();
    };
    // Tabbing to a painting that is off to the side brings it into view.
    const focus = (e: FocusEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>(".painting");
      if (!media.matches || !el || !(e.target as HTMLElement).matches(":focus-visible")) return;
      const x = el.offsetLeft + el.offsetWidth / 2 - v.clientWidth / 2;
      window.scrollTo({ top: window.scrollY + s.getBoundingClientRect().top + Math.min(travel, Math.max(0, x)) });
    };

    const observer = new ResizeObserver(measure);
    observer.observe(v);
    observer.observe(t);
    media.addEventListener("change", measure);
    window.addEventListener("scroll", queue, { passive: true });
    v.addEventListener("scroll", queue, { passive: true });
    t.addEventListener("focusin", focus);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      media.removeEventListener("change", measure);
      window.removeEventListener("scroll", queue);
      v.removeEventListener("scroll", queue);
      t.removeEventListener("focusin", focus);
    };
  }, [slugs]);

  return (
    <section ref={section} id="works" className="moving" data-ink="light" style={{ backgroundColor: work(slugs[0]).wall }}>
      <div ref={view} className="moving__view">
        <div ref={track} className="moving__track">
          <div className="moving__intro">{children}</div>
          {slugs.map((slug) => <Painting key={slug} slug={slug} />)}
        </div>
      </div>
    </section>
  );
}
