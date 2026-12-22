"use client";

import Image from "next/image";
import { useState } from "react";
import { works, type Work } from "@/data/works";
import { useGallery } from "./gallery";

export function Catalogue() {
  const { open } = useGallery();
  const [shown, setShown] = useState<Work>(works[0]);

  return (
    <div className="catalogue">
      <ul>
        {(works as readonly Work[]).map((w, i) => (
          <li key={w.slug}>
            <button type="button" onClick={() => open(works[i].slug)} onPointerEnter={() => setShown(w)} onFocus={() => setShown(w)} style={{ "--wall": w.wall } as React.CSSProperties} data-ink={w.ink}>
              <span className="catalogue__title">{w.title}</span>
              <span className="catalogue__medium">{[w.medium, w.size].filter(Boolean).join(", ") || "Details on request"}</span>
              <span className="catalogue__year">{w.year}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="catalogue__preview" aria-hidden="true">
        <Image src={`/works/${shown.slug}.webp`} alt="" width={shown.w} height={shown.h} />
      </div>
    </div>
  );
}
