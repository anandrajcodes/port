"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { cooking } from "@/lib/data";
import Reveal from "./Reveal";

/** Masonry photo wall of dishes, with a click-to-open lightbox (arrow keys / Esc). */
export default function CookingGallery() {
  const [open, setOpen] = useState<number | null>(null);
  const n = cooking.length;

  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => ((i ?? 0) + 1) % n);
      if (e.key === "ArrowLeft") setOpen((i) => ((i ?? 0) - 1 + n) % n);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, n]);

  return (
    <section aria-label="Cooking">
      <Reveal className="mb-6 flex items-end justify-between">
        <h2 className="text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold tracking-[-0.03em]">From my kitchen</h2>
        <p className="mono !text-[10px] text-muted">{n} dishes · click to enlarge</p>
      </Reveal>
      <div className="columns-2 gap-4 md:columns-3">
        {cooking.map((c, i) => (
          <Reveal key={c.src} delay={(i % 3) * 80} className="mb-4 break-inside-avoid">
            <button
              onClick={() => setOpen(i)}
              className="group relative block w-full overflow-hidden rounded-[20px] bg-[var(--paper2)]"
              aria-label={`Open ${c.caption}`}
            >
              <Image
                src={c.src}
                alt={c.caption}
                width={c.w}
                height={c.h}
                sizes="(min-width:768px) 33vw, 50vw"
                className="h-auto w-full transition-transform duration-[900ms] ease-expo group-hover:scale-[1.05]"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-left text-[13px] text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                {c.caption}
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-label="Photo viewer"
          className="fixed inset-0 z-[85] grid place-items-center bg-[#0f0d0c]/90 p-4 backdrop-blur-md page-in"
          onClick={() => setOpen(null)}
        >
          <div className="relative h-[85svh] w-[min(92vw,1100px)]" onClick={(e) => e.stopPropagation()}>
            <Image src={cooking[open].src} alt={cooking[open].caption} fill sizes="92vw" className="object-contain" />
          </div>
          <button onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + n) % n); }} className="pill absolute left-4 top-1/2 !text-white" aria-label="Previous">←</button>
          <button onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % n); }} className="pill absolute right-4 top-1/2 !text-white" aria-label="Next">→</button>
          <p className="mono absolute bottom-5 !text-[10px] text-white/60">
            {cooking[open].caption} · {String(open + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </p>
          <button onClick={() => setOpen(null)} className="mono absolute right-5 top-5 rounded-full border border-white/20 px-4 py-2 !text-[10px] text-white hover:bg-white hover:text-black">✕ Close</button>
        </div>
      )}
    </section>
  );
}
