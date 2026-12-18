"use client";
import Link from "next/link";
import { useState } from "react";
import { featured, projects, services } from "@/lib/data";
import DeviceMock from "./Mockups";
import Reveal from "./Reveal";

/** Hover list of selected projects with a live preview that follows the active row. */
export default function SelectedWork() {
  const [active, setActive] = useState(featured[0]);
  const list = featured.map((k) => projects[k]);
  const serviceFor = (slug: string) => services.find((s) => s.projects.includes(slug))!;

  return (
    <section className="px-5 py-28 md:px-16" aria-label="Selected work">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="mb-4 flex items-center gap-2 text-[13px] text-muted">
            <span className="h-1 w-1 rounded-full bg-current" /> Selected work
          </p>
          <h2 className="text-[clamp(2.4rem,5.6vw,4.4rem)] font-semibold leading-[1] tracking-tightest">
            Things I&apos;ve built.
          </h2>
        </div>
        <p className="max-w-[38ch] text-[15px] leading-relaxed text-muted">
          A few projects across full-stack, AI/ML and tooling. Every door above holds more.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <ul className="border-t border-line">
          {list.map((p, i) => (
            <li key={p.slug} className="border-b border-line">
              <Link
                href={`/${serviceFor(p.slug).slug}`}
                onMouseEnter={() => setActive(p.slug)}
                onFocus={() => setActive(p.slug)}
                className="group flex items-center gap-5 py-6 md:py-8"
              >
                <span className="font-mono text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span
                  className={`text-[clamp(1.6rem,3.6vw,2.8rem)] font-semibold tracking-[-0.03em] transition-all duration-500 ease-expo ${
                    active === p.slug ? "translate-x-2" : "opacity-40"
                  }`}
                >
                  {p.title}
                </span>
                <span className="ml-auto hidden text-right text-[13px] text-muted md:block">{p.eyebrow}</span>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line transition-transform duration-500 group-hover:-rotate-45">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="relative hidden lg:block">
          <div className="sticky top-28 grid min-h-[380px] place-items-center rounded-[28px] bg-[var(--paper2)] p-8">
            {list.map((p) => (
              <div
                key={p.slug}
                className="absolute inset-8 grid place-items-center transition-all duration-700 ease-expo"
                style={{
                  opacity: active === p.slug ? 1 : 0,
                  transform: active === p.slug ? "none" : "translateY(20px) scale(.97)",
                }}
              >
                <div className="w-full">
                  <DeviceMock project={p} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
