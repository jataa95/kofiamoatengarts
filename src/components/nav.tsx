"use client";

import { useEffect, useRef, useState } from "react";
import { work, type Slug } from "@/data/works";

const links: { id: string; label: string; band: Slug }[] = [
  { id: "works", label: "Works", band: "bound-by-love" },
  { id: "denim", label: "Denim", band: "trapped" },
  { id: "artist", label: "Artist", band: "coral-beads" },
  { id: "index", label: "Index", band: "between-what-was" },
  { id: "enquire", label: "Enquire", band: "akuaba" },
];

/** A fixed bar painted the same colour as the wall it is passing over. */
export function Nav() {
  const bar = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const [section, setSection] = useState("top");

  useEffect(() => {
    const nav = bar.current!;
    const walls = Array.from(document.querySelectorAll<HTMLElement>("main > section, .foot"));
    let frame = 0;
    let until = 0;

    const paint = () => {
      const line = nav.offsetHeight / 2;
      let under = walls[0];
      let id = "top";
      for (const wall of walls) {
        const { top } = wall.getBoundingClientRect();
        if (top <= line) under = wall;
        if (wall.id && top <= window.innerHeight * 0.4) id = wall.id;
      }
      const colour = getComputedStyle(under).backgroundColor;
      nav.style.backgroundColor = colour === "rgba(0, 0, 0, 0)" ? "" : colour;
      nav.dataset.ink = under.dataset.ink ?? "dark";
      setSection(id);
      // Keep up while a wall is fading from one colour to another.
      frame = performance.now() < until ? requestAnimationFrame(paint) : 0;
    };
    const queue = () => { frame ||= requestAnimationFrame(paint); };
    // Two frames, so the moving wall has settled on its colour before it is read.
    const onScroll = () => { until = performance.now() + 50; queue(); };
    const onFade = (e: TransitionEvent) => {
      if (e.propertyName !== "background-color" || !walls.includes(e.target as HTMLElement)) return;
      until = performance.now() + 900;
      queue();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.addEventListener("transitionrun", onFade);
    onScroll();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("transitionrun", onFade);
    };
  }, []);

  return (
    <>
      <header ref={bar} className="bar" data-ink="dark" data-home={section === "top"}>
        <a href="#top" className="bar__brand" aria-label="Kofi Amoateng, back to top">
          <svg viewBox="4 3 25 27" aria-hidden="true"><path d="m6 5 7-1-1 11-6 2zM6 19l7-2v11H6zM14 13l9-9 4 4-10 9zM15 18l4-3 8 10-4 3z" /></svg>
          <span>Kofi Amoateng</span>
        </a>
        <nav aria-label="Main">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} aria-current={section === l.id ? "true" : undefined}>{l.label}</a>
          ))}
        </nav>
        <button type="button" className="bar__menu" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>Menu</button>
      </header>
      <dialog ref={menu} className="menu" aria-label="Menu">
        <button type="button" className="menu__close" onClick={() => menu.current?.close()}>Close</button>
        <nav aria-label="Menu">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} style={{ backgroundColor: work(l.band).wall }} onClick={() => menu.current?.close()}>{l.label}</a>
          ))}
        </nav>
      </dialog>
    </>
  );
}
