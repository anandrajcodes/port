"use client";
import { useEffect, useRef, useState } from "react";
import { timeline } from "@/lib/data";
import Reveal from "./Reveal";

/** One odometer column: a strip of digits 0–9 that slides to the target digit. */
function Digit({ d }: { d: string }) {
  const n = Number(d);
  return (
    <span className="relative inline-block h-[1em] overflow-hidden align-top">
      <span
        className="flex flex-col transition-transform duration-[900ms] ease-expo"
        style={{ transform: `translateY(-${n * 10}%)` }}
      >
        {Array.from({ length: 10 }).map((_, k) => (
          <span key={k} className="h-[1em] leading-[1em]">
            {k}
          </span>
        ))}
      </span>
    </span>
  );
}

export default function Timeline() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const cur = timeline[active];
  const pct = ((active + 1) / timeline.length) * 100;

  return (
    <section id="story" className="relative">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,rgba(222,150,100,.35),transparent_45%),radial-gradient(ellipse_at_100%_100%,rgba(222,150,100,.18),transparent_45%)]" />
      <div className="relative grid md:grid-cols-2">
        {/* sticky left: heading + rolling year */}
        <div className="px-5 pt-28 md:sticky md:top-0 md:h-[100svh] md:px-16 md:pt-0">
          <div className="flex h-full flex-col justify-center">
            <Reveal>
              <p className="mb-4 flex items-center gap-2 text-[13px] text-muted">
                <span className="h-1 w-1 rounded-full bg-current" /> My story
              </p>
              <h2 className="text-[clamp(2.6rem,5.4vw,4.4rem)] font-semibold leading-[1] tracking-tightest">
                Let&apos;s go back
                <br />
                in time.
              </h2>
            </Reveal>
            <p
              aria-live="polite"
              aria-label={cur.year}
              className="mt-8 flex text-[clamp(4.5rem,11vw,9rem)] font-semibold leading-none tracking-[-0.05em] tabular-nums"
            >
              {cur.year.split("").map((d, i) => (
                <Digit key={i} d={d} />
              ))}
            </p>
            <p className="mono mt-5 !text-[10px] text-muted">{cur.range}</p>
            <div className="mt-6 hidden items-center gap-4 md:flex">
              <span className="font-mono text-[12px]">
                <b>{String(active + 1).padStart(2, "0")}</b>
                <span className="text-muted"> / {String(timeline.length).padStart(2, "0")}</span>
              </span>
              <span className="h-px w-40 bg-[var(--line)]">
                <span className="block h-px bg-[var(--ink)] transition-all duration-700 ease-expo" style={{ width: `${pct}%` }} />
              </span>
            </div>
          </div>
        </div>

        {/* right: entries along a vertical rail */}
        <div className="relative px-5 pb-28 pt-10 md:px-16 md:py-[30vh]">
          <span className="absolute bottom-0 left-5 top-0 w-px bg-[var(--line)] md:left-0" />
          {timeline.map((t, i) => (
            <div
              key={t.year + t.title}
              data-i={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className="relative py-10 pl-8 transition-opacity duration-700 md:min-h-[46vh] md:pl-14"
              style={{ opacity: active === i ? 1 : 0.35 }}
            >
              <span
                className={`absolute left-[-5px] top-[3.2rem] h-[11px] w-[11px] rounded-full border-2 border-[var(--ink)] transition-colors duration-500 md:-left-[5px] ${
                  active === i ? "bg-[var(--ink)]" : "bg-[var(--paper)]"
                }`}
              />
              <p className="mono !text-[10px] text-muted">{t.range}</p>
              <h3 className="mt-2 text-[clamp(1.5rem,2.6vw,2rem)] font-semibold tracking-[-0.025em]">
                {t.title}
                {t.future && (
                  <span className="ml-3 rounded-full border border-dashed border-line px-2 py-0.5 align-middle font-mono text-[9px] uppercase tracking-[0.15em] text-muted">
                    Upcoming
                  </span>
                )}
              </h3>
              <p className="mt-1 text-[15px] font-medium text-muted">{t.org}</p>
              <ul className="mt-4 max-w-[48ch] space-y-2 text-[15px] leading-relaxed text-muted">
                {t.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span className="mt-[0.7em] h-px w-3 shrink-0 bg-current" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
