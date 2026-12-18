"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { education, site, skillGroups, roles } from "@/lib/data";
import { useUI } from "./UIProvider";

/**
 * Holographic trading-card: tilts toward the pointer, can be dragged to spin,
 * and flips (click / tap / F key) to show the skill sheet on the back.
 */
export default function AbilityCardModal({ open }: { open: boolean }) {
  const { close } = useUI();
  const [rot, setRot] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50 });
  const [flipped, setFlipped] = useState(false);
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ x: number; y: number; ry: number; rx: number; moved: boolean } | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      setFlipped(false);
      setRot({ x: 0, y: 0 });
    }
    const k = (e: KeyboardEvent) => open && e.key.toLowerCase() === "f" && setFlipped((f) => !f);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  const onMove = (e: React.PointerEvent) => {
    const r = cardRef.current?.getBoundingClientRect();
    if (!r) return;
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setGlare({ x: px * 100, y: py * 100 });
    if (drag.current) {
      const dx = e.clientX - drag.current.x;
      const dy = e.clientY - drag.current.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) drag.current.moved = true;
      setRot({ x: drag.current.rx - dy * 0.3, y: drag.current.ry + dx * 0.5 });
    } else {
      setRot({ x: (0.5 - py) * 22, y: (px - 0.5) * 26 });
    }
  };
  const onDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, y: e.clientY, ry: rot.y, rx: rot.x, moved: false };
    setDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onUp = () => {
    const d = drag.current;
    drag.current = null;
    setDragging(false);
    if (!d) return;
    if (!d.moved) {
      setFlipped((f) => !f);
      setRot({ x: 0, y: 0 });
      return;
    }
    // a hard spin past 90° flips the card
    const turns = Math.round(rot.y / 180);
    if (Math.abs(turns) % 2 === 1) setFlipped((f) => !f);
    setRot({ x: 0, y: 0 });
  };

  const holo = {
    background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,.55), transparent 40%),
      linear-gradient(${105 + rot.y * 2}deg, rgba(255,0,140,.18), rgba(0,200,255,.18) 30%, rgba(120,255,140,.16) 55%, rgba(255,220,0,.18) 80%, rgba(255,0,140,.18))`,
    mixBlendMode: "color-dodge" as const,
  };

  const face = "absolute inset-0 overflow-hidden rounded-[22px] [backface-visibility:hidden]";

  return (
    <div
      aria-hidden={!open}
      role="dialog"
      aria-label="Ability card"
      className={`fixed inset-0 z-[75] grid place-items-center bg-[#0f0d0c]/85 backdrop-blur-md transition-opacity duration-500 ${
        open ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <button
        onClick={close}
        className="mono absolute right-5 top-5 rounded-full border border-white/20 px-4 py-2 !text-[10px] text-white hover:bg-white hover:text-black"
      >
        ✕ Close
      </button>

      <div className={`transition-all duration-700 ease-expo ${open ? "scale-100 opacity-100" : "scale-90 opacity-0"}`} style={{ perspective: 1400 }}>
        <div
          ref={cardRef}
          onPointerMove={onMove}
          onPointerDown={onDown}
          onPointerUp={onUp}
          onPointerLeave={() => !drag.current && setRot({ x: 0, y: 0 })}
          className="relative h-[min(560px,78svh)] w-[min(360px,82vw)] cursor-grab touch-none select-none active:cursor-grabbing [transform-style:preserve-3d]"
          style={{
            transform: `rotateX(${rot.x}deg) rotateY(${rot.y + (flipped ? 180 : 0)}deg)`,
            transition: dragging ? "none" : "transform .7s cubic-bezier(.16,1,.3,1)",
          }}
        >
          {/* FRONT */}
          <div className={`${face} bg-gradient-to-br from-[#2a2624] via-[#1a1818] to-[#0e0c0b] p-[10px] text-[#ece7e2] shadow-[0_50px_100px_-30px_rgba(0,0,0,.8)]`}>
            <div className="relative flex h-full flex-col rounded-[14px] border border-[#c9a45c]/40 p-5">
              <div className="flex items-center justify-between">
                <span className="mono !text-[9px] text-[#c9a45c]">Ability card · No. 001</span>
                <span className="rounded-full border border-[#c9a45c]/50 px-2 py-0.5 font-mono text-[9px] text-[#c9a45c]">
                  CGPA {education.cgpa}
                </span>
              </div>
              <div className="relative mt-4 flex-1 overflow-hidden rounded-xl bg-gradient-to-b from-[#3a3532] to-[#1f1c1a]">
                <Image src={site.photo} alt="" fill unoptimized={site.photo.endsWith(".svg")} sizes="340px" className="object-contain object-bottom grayscale" draggable={false} />
              </div>
              <p className="mt-4 text-[28px] font-semibold leading-none tracking-[-0.03em]">{site.name}</p>
              <p className="mt-1 text-[13px] text-white/60">{roles[0]} · AI/ML enthusiast</p>
              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 text-center">
                {[
                  ["Year", "3rd"],
                  ["Branch", "ISE"],
                  ["Base", "BLR"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/40">{k}</p>
                    <p className="text-[15px] font-medium">{v}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="pointer-events-none absolute inset-0 rounded-[22px] opacity-35" style={holo} />
          </div>

          {/* BACK */}
          <div className={`${face} bg-gradient-to-br from-[#efe9e2] to-[#d8d0c6] p-[10px] text-[#1a1818] [transform:rotateY(180deg)]`}>
            <div className="flex h-full flex-col rounded-[14px] border border-[#1a1818]/15 p-5">
              <p className="mono !text-[9px] text-[#1a1818]/60">Abilities</p>
              <p className="mt-1 text-[20px] font-semibold tracking-[-0.02em]">{education.short}</p>
              <p className="text-[12px] text-[#1a1818]/60">
                {education.degree} · {education.years}
              </p>
              <div className="mt-3 flex-1 space-y-2.5 overflow-hidden">
                {skillGroups.map((g) => (
                  <div key={g.label}>
                    <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#1a1818]/50">{g.label}</p>
                    <p className="text-[11.5px] leading-snug">{g.items.join(" · ")}</p>
                  </div>
                ))}
              </div>
              <p className="mt-2 border-t border-[#1a1818]/10 pt-2 text-center font-mono text-[8px] uppercase tracking-[0.2em] text-[#1a1818]/50">
                Tap to flip back
              </p>
            </div>
            <div className="pointer-events-none absolute inset-0 rounded-[22px] opacity-25" style={holo} />
          </div>
        </div>
      </div>
      <p className="mono absolute bottom-6 !text-[10px] text-white/50">Move to tilt · drag to spin · click or F to flip</p>
    </div>
  );
}
