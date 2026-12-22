"use client";
import { useEffect, useState } from "react";
import { site } from "@/lib/data";

/** Dark opening screen: counts 000 → 100, then asks the visitor to click to enter. Shown once per session. */
export default function Loader() {
  const [n, setN] = useState(0);
  const [phase, setPhase] = useState<"count" | "ready" | "leaving" | "gone">("count");

  useEffect(() => {
    try {
      if (sessionStorage.getItem("entered")) {
        setPhase("gone");
        return;
      }
    } catch {}
    document.documentElement.style.overflow = "hidden";
    let raf = 0;
    const t0 = performance.now();
    const dur = 2600;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setPhase("ready");
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const enter = () => {
    if (phase !== "ready") return;
    setPhase("leaving");
    try {
      sessionStorage.setItem("entered", "1");
    } catch {}
    document.documentElement.style.overflow = "";
    setTimeout(() => setPhase("gone"), 1100);
  };

  if (phase === "gone") return null;

  return (
    <div
      onClick={enter}
      role="dialog"
      aria-label="Loading"
      className={`fixed inset-0 z-[90] cursor-pointer overflow-hidden bg-[#141211] text-[#ece7e2] transition-[clip-path] duration-[1100ms] ease-expo ${
        phase === "leaving" ? "[clip-path:inset(0_0_100%_0)]" : "[clip-path:inset(0_0_0_0)]"
      }`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_80%,rgba(160,96,50,.35),transparent_55%),radial-gradient(ellipse_at_90%_20%,rgba(120,100,80,.18),transparent_50%)]" />
      <div className="relative flex items-center justify-between px-6 py-6 text-[13px] md:px-10">
        <span>
          <b className="font-medium">{site.name}</b> <span className="text-white/50">· Portfolio</span>
        </span>
        <span className="hidden text-white/60 sm:block">Explorer · Developer · Recruiter · Foodie & Poet</span>
      </div>
      <div className="absolute inset-x-6 bottom-8 flex items-end justify-between md:inset-x-10 md:bottom-10">
        <div>
          <p className="mono mb-3 !text-[10px] text-white/50">
            {phase === "count" ? "Opening up the work" : "Ready when you are"}
          </p>
          <p className="text-[clamp(4rem,12vw,9rem)] font-medium leading-[0.85] tracking-tightest tabular-nums">
            {String(n).padStart(3, "0")}
          </p>
        </div>
        <div className="flex w-40 flex-col items-end gap-4 md:w-72">
          <button
            onClick={enter}
            className={`rounded-full border border-white/25 px-5 py-2.5 text-sm transition-all duration-700 ease-expo hover:bg-white hover:text-black ${
              phase === "count" ? "translate-y-3 opacity-0" : "opacity-100"
            }`}
          >
            Click to enter
          </button>
          <div className="h-px w-full bg-white/15">
            <div className="h-px bg-white/80" style={{ width: `${n}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
