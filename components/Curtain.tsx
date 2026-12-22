"use client";
import { useEffect, useState } from "react";
import { site } from "@/lib/data";
import { profiles } from "@/lib/profiles";

// Velvet look: vertical folds (repeating light/dark bands) over a deep base colour.
const velvet = (side: "l" | "r") => ({
  background: `
    linear-gradient(${side === "l" ? "90deg" : "270deg"}, rgba(0,0,0,0) 70%, rgba(0,0,0,.55) 100%),
    repeating-linear-gradient(90deg,
      #3a2418 0px, #5a3a26 22px, #7a5236 38px, #5a3a26 56px, #2e1c13 78px, #3a2418 96px),
    #3a2418`,
});

/**
 * Opening curtain on the profile page. Two velvet panels hide the "Who's viewing?" screen
 * until the visitor clicks the note (or presses Enter / Space). Shown once per browser session.
 */
export default function Curtain() {
  const [phase, setPhase] = useState<"closed" | "opening" | "gone">("closed");

  useEffect(() => {
    try {
      if (sessionStorage.getItem("entered")) {
        setPhase("gone");
        return;
      }
    } catch {}
    document.documentElement.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => (e.key === "Enter" || e.key === " ") && open();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function open() {
    setPhase((p) => {
      if (p !== "closed") return p;
      try {
        sessionStorage.setItem("entered", "1");
      } catch {}
      setTimeout(() => {
        document.documentElement.style.overflow = "";
        setPhase("gone");
      }, 1600);
      return "opening";
    });
  }

  if (phase === "gone") return null;
  const opening = phase === "opening";
  const names = profiles.filter((p) => !p.soon).map((p) => p.name).join(" · ");

  return (
    <div role="dialog" aria-label="Opening curtain" className="fixed inset-0 z-[90] overflow-hidden" onClick={open}>
      {/* Panels */}
      <div
        className="absolute inset-y-0 left-0 w-1/2 origin-top-left transition-transform duration-[1500ms] ease-[cubic-bezier(.7,0,.2,1)]"
        style={{ ...velvet("l"), transform: opening ? "translateX(-100%) skewX(4deg)" : "none" }}
      />
      <div
        className="absolute inset-y-0 right-0 w-1/2 origin-top-right transition-transform duration-[1500ms] ease-[cubic-bezier(.7,0,.2,1)]"
        style={{ ...velvet("r"), transform: opening ? "translateX(100%) skewX(-4deg)" : "none" }}
      />
      {/* Pelmet (top valance) */}
      <div
        className={`absolute inset-x-0 top-0 h-16 transition-transform duration-[1500ms] ease-[cubic-bezier(.7,0,.2,1)] md:h-20 ${opening ? "-translate-y-full" : ""}`}
        style={{
          background: "repeating-linear-gradient(90deg,#2a1a11 0 30px,#4a2f1f 30px 60px)",
          boxShadow: "0 12px 30px rgba(0,0,0,.55)",
          borderBottom: "3px solid #b08a4a",
        }}
      />

      {/* Header, like the old opening screen */}
      <div className={`relative z-10 flex items-center justify-between px-6 pt-24 text-[13px] text-[#ece7e2] transition-opacity duration-500 md:px-10 md:pt-28 ${opening ? "opacity-0" : ""}`}>
        <span>
          <b className="font-medium">{site.name}</b> <span className="text-white/60">· Portfolio</span>
        </span>
        <span className="hidden text-white/70 sm:block">{names}</span>
      </div>

      {/* The note with a pull cord */}
      <div className={`absolute left-1/2 top-0 z-10 flex -translate-x-1/2 flex-col items-center transition-all duration-700 ${opening ? "-translate-y-[120%] opacity-0" : ""}`}>
        <div className="h-[30vh] w-px bg-[#d8b46a]/80" />
        <button
          onClick={(e) => {
            e.stopPropagation();
            open();
          }}
          className="curtain-note group relative w-[min(78vw,300px)] rotate-[-2deg] rounded-[4px] bg-[#f3ead8] px-6 py-5 text-center text-[#2a1a11] shadow-[0_18px_40px_rgba(0,0,0,.5)] transition-transform hover:rotate-0 hover:scale-[1.03]"
        >
          <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-[#b08a4a] shadow" />
          <span className="block font-mono text-[10px] uppercase tracking-[0.25em] text-[#8a6a3a]">A note for you</span>
          <span className="mt-2 block text-[22px] font-semibold leading-tight">Please remove the curtain</span>
          <span className="mt-2 block text-[13px] leading-snug text-[#5a4632]">
            Behind it: one portfolio, {profiles.filter((p) => !p.soon).length} designs. Pick whichever you like.
          </span>
          <span className="mt-4 inline-block rounded-full bg-[#2a1a11] px-4 py-2 text-[12px] font-medium text-[#f3ead8] transition-colors group-hover:bg-[#7a1f1f]">
            Pull the curtain ↔
          </span>
        </button>
        <span className="mt-5 text-[11px] text-white/50">or press Enter</span>
      </div>
    </div>
  );
}
