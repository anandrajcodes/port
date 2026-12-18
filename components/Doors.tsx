"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { services, type Service } from "@/lib/data";
import Reveal from "./Reveal";

function Door({ s, index, onEnter }: { s: Service; index: number; onEnter: (s: Service) => void }) {
  const [entering, setEntering] = useState(false);
  return (
    <button
      onClick={() => {
        setEntering(true);
        onEnter(s);
      }}
      aria-label={`Open the ${s.title} door`}
      className="group relative shrink-0 snap-center outline-none [perspective:1400px]"
      style={{ width: "clamp(150px,17vw,230px)" }}
    >
      {/* frame */}
      <div className="relative aspect-[0.5] rounded-t-full bg-gradient-to-b from-[#f6f3ef] to-[#dcd6cf] p-[9%] pb-0 shadow-[0_30px_60px_-30px_rgba(0,0,0,.45),inset_0_2px_0_#fff]">
        {/* the room behind */}
        <div className="absolute inset-[9%] bottom-0 overflow-hidden rounded-t-full bg-[#120f0d]">
          <div
            className="absolute inset-0 opacity-90"
            style={{
              background: `radial-gradient(ellipse at 50% 85%, #ffd9a0 0%, ${s.color} 45%, #0d0b0a 85%)`,
            }}
          />
          <div className="absolute inset-x-0 bottom-[16%] text-center">
            <p className="mono !text-[8px] text-white/70">{String(index + 1).padStart(2, "0")}</p>
            <p className="mt-1 px-2 text-[13px] font-medium leading-tight text-white">{s.title}</p>
            <p className="mono mt-2 !text-[8px] text-white/60">Step inside →</p>
          </div>
        </div>
        {/* the door leaf */}
        <div
          className="relative h-full origin-left rounded-t-full transition-transform duration-[1100ms] ease-expo [transform-style:preserve-3d] group-hover:[transform:rotateY(-38deg)] group-focus-visible:[transform:rotateY(-38deg)]"
          style={{
            transform: entering ? "rotateY(-95deg)" : undefined,
            background: `repeating-linear-gradient(90deg, ${s.color} 0 7px, ${s.dark} 7px 8px)`,
            boxShadow: "inset 0 0 0 3px rgba(0,0,0,.18), inset 0 -40px 60px rgba(0,0,0,.25)",
          }}
        >
          {/* brass plaque */}
          <div className="absolute left-1/2 top-[26%] w-[64%] -translate-x-1/2 rounded-[3px] bg-gradient-to-b from-[#e7cf93] via-[#c9a45c] to-[#9c7a3a] px-1 py-1.5 text-center shadow-[0_2px_4px_rgba(0,0,0,.35),inset_0_1px_0_rgba(255,255,255,.6)]">
            {s.doorLabel.map((l) => (
              <span key={l} className="block font-mono text-[7px] font-semibold leading-[1.3] tracking-[0.14em] text-[#4a3815] md:text-[8px]">
                {l}
              </span>
            ))}
          </div>
          {/* handle + keyhole */}
          <div className="absolute right-[12%] top-[56%] flex items-center">
            <span className="h-[5px] w-6 rounded-full bg-gradient-to-b from-[#f0d9a0] to-[#9c7a3a] shadow" />
            <span className="-ml-1 h-3 w-3 rounded-full bg-gradient-to-b from-[#f0d9a0] to-[#9c7a3a] shadow" />
          </div>
          <div className="absolute right-[16%] top-[62%] h-3 w-2 rounded-full bg-gradient-to-b from-[#e7cf93] to-[#8c6a2a]">
            <span className="absolute left-1/2 top-1 h-1 w-[2px] -translate-x-1/2 bg-black/70" />
          </div>
        </div>
      </div>
      {/* threshold + floor glow */}
      <div className="mx-[-6%] h-2 rounded-sm bg-gradient-to-b from-[#f4f1ed] to-[#cfc8c0]" />
      <div
        className="pointer-events-none absolute -bottom-10 left-1/2 h-10 w-[80%] -translate-x-1/2 rounded-[50%] opacity-0 blur-xl transition-opacity duration-700 group-hover:opacity-80"
        style={{ background: "#ffcf87" }}
      />
    </button>
  );
}

export default function Doors() {
  const router = useRouter();
  const [fade, setFade] = useState<string | null>(null);

  const enter = (s: Service) => {
    setFade(s.color);
    setTimeout(() => router.push(`/${s.slug}`), 850);
  };

  return (
    <section id="works" className="relative overflow-hidden bg-gradient-to-b from-[#d9d4ce] via-[#e2ddd8] to-[var(--paper)] pb-28 pt-28 text-[#1a1818]">
      {/* wall panelling */}
      <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0_119px,rgba(0,0,0,.035)_119px_120px)]" />
      <Reveal className="relative px-5 text-center">
        <p className="mb-4 inline-flex items-center gap-2 text-[13px] text-[#6d6762]">
          <span className="h-1 w-1 rounded-full bg-current" /> My work, one door per skill
        </p>
        <h2 className="text-[clamp(2.6rem,6.4vw,5.2rem)] font-semibold leading-[1] tracking-tightest">
          Magic happens
          <br />
          behind the doors
        </h2>
      </Reveal>

      <Reveal delay={150} className="relative mt-16">
        <div className="no-scrollbar mx-auto flex max-w-[1400px] snap-x snap-mandatory items-end gap-6 overflow-x-auto px-8 pb-12 md:justify-center md:gap-8 md:px-10" data-lenis-prevent-horizontal>
          {services.map((s, i) => (
            <Door key={s.slug} s={s} index={i} onEnter={enter} />
          ))}
        </div>
        <p className="mono text-center !text-[10px] text-[#6d6762]">Hover to peek · click to step inside</p>
      </Reveal>

      {/* floor */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[var(--paper)]" />

      {/* full-screen colour wipe when entering a door */}
      <div
        className="pointer-events-none fixed inset-0 z-[80] transition-opacity duration-700 ease-expo"
        style={{ background: fade ?? "transparent", opacity: fade ? 1 : 0 }}
      />
      <style>{`.no-scrollbar::-webkit-scrollbar{display:none}.no-scrollbar{scrollbar-width:none}`}</style>
    </section>
  );
}
