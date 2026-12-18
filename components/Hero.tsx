"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { roles, site, education } from "@/lib/data";
import { useUI } from "./UIProvider";
import { scrollToId } from "./SmoothScroll";

/** Desk-calendar style flip card cycling through roles, with spiral rings on top. */
function FlipRoles() {
  const [i, setI] = useState(0);
  const [flipping, setFlipping] = useState(false);
  useEffect(() => {
    const t = setInterval(() => {
      setFlipping(true);
      setTimeout(() => {
        setI((v) => (v + 1) % roles.length);
        setFlipping(false);
      }, 520);
    }, 2800);
    return () => clearInterval(t);
  }, []);
  const next = (i + 1) % roles.length;

  const Sheet = ({ idx, className = "", style }: { idx: number; className?: string; style?: React.CSSProperties }) => (
    <div
      className={`absolute inset-0 flex items-center rounded-[14px] bg-gradient-to-b from-[#fbfaf8] to-[#efebe6] px-5 shadow-[0_1px_0_#fff_inset,0_18px_40px_-18px_rgba(0,0,0,.45)] md:px-7 ${className}`}
      style={style}
    >
      <span className="text-[clamp(1.6rem,4.2vw,3.1rem)] font-semibold tracking-[-0.035em] text-[#1a1818]">
        {roles[idx]}
      </span>
      <span className="absolute bottom-2 right-3 font-mono text-[9px] text-[#1a1818]/40">
        {String(idx + 1).padStart(2, "0")} / {String(roles.length).padStart(2, "0")}
      </span>
    </div>
  );

  return (
    <div className="relative mt-4 h-[clamp(70px,9vw,104px)] w-[min(92vw,560px)] [perspective:1200px]">
      {/* spiral rings */}
      <div className="absolute -top-3 left-6 right-6 z-20 flex justify-between">
        {Array.from({ length: 16 }).map((_, k) => (
          <span
            key={k}
            className="h-5 w-[5px] rounded-full bg-gradient-to-b from-[#f4f1ed] via-[#9c958e] to-[#d9d4ce] shadow-[0_1px_1px_rgba(0,0,0,.3)]"
          />
        ))}
      </div>
      {/* stack edges */}
      <div className="absolute inset-x-2 -bottom-2 h-full rounded-[14px] bg-[#d9d3cc]" />
      <div className="absolute inset-x-1 -bottom-1 h-full rounded-[14px] bg-[#e4dfd9]" />
      <Sheet idx={next} />
      <Sheet
        idx={i}
        className="origin-top [backface-visibility:hidden]"
        style={{
          transform: flipping ? "rotateX(-100deg)" : "rotateX(0)",
          opacity: flipping ? 0.2 : 1,
          transition: flipping ? "transform .52s cubic-bezier(.55,0,.75,.2), opacity .52s ease-in" : "none",
        }}
      />
    </div>
  );
}

export default function Hero() {
  const { open } = useUI();
  return (
    <section
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 pb-24 pt-28 md:px-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(255,255,255,.55),transparent_60%)] opacity-70" />

      {/* Portrait */}
      <div className="absolute bottom-0 right-0 hidden h-[86vh] w-[44vw] max-w-[640px] lg:block">
        <Image
          src={site.photo}
          alt={`Portrait of ${site.name}`}
          fill
          priority
          unoptimized={site.photo.endsWith(".svg")}
          sizes="44vw"
          className="object-contain object-bottom grayscale mix-blend-multiply"
        />
        <button
          onClick={() => open("card")}
          className="pill absolute bottom-[22%] left-[8%] z-10 !border-white/10 !bg-[#1a1818]/90 !text-[#ece7e2] shadow-xl transition-transform duration-500 hover:-translate-y-1"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> My ability card
        </button>
      </div>

      <div className="relative z-10 max-w-[900px]">
        <p className="mb-6 flex items-center gap-2 text-[13px] text-muted page-in">
          <span className="h-1 w-1 rounded-full bg-current" /> Engineering student · {education.short}
        </p>
        <h1 className="sr-only">
          Hi, I&apos;m {site.firstName}. I am a full-stack developer, software developer, AI/ML enthusiast and problem
          solver.
        </h1>
        <div aria-hidden className="page-in" style={{ animationDelay: "120ms" }}>
          <p className="text-[clamp(3rem,8.4vw,6.6rem)] font-semibold leading-[0.98] tracking-tightest">
            Hi, I&apos;m {site.firstName}.
          </p>
          <p className="text-[clamp(3rem,8.4vw,6.6rem)] font-semibold leading-[0.98] tracking-tightest text-muted">
            I am a
          </p>
          <FlipRoles />
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-3 page-in" style={{ animationDelay: "260ms" }}>
          <button onClick={() => open("contact")} className="btn-primary">
            Hire me
            <span className="arrow">→</span>
          </button>
          <button onClick={() => scrollToId("works")} className="btn-ghost">
            See my work
          </button>
          <button onClick={() => open("card")} className="btn-ghost lg:hidden">
            My ability card
          </button>
        </div>
      </div>

      <div className="absolute inset-x-5 bottom-6 z-10 flex items-end justify-between md:inset-x-16">
        <div className="mono !text-[10px] leading-relaxed text-muted">
          <p className="flex items-center gap-2 text-[var(--ink)]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Open to internships
          </p>
          <p>{site.location}</p>
        </div>
        <p className="mono !text-[10px] text-muted">Scroll to explore ↓</p>
      </div>
    </section>
  );
}
