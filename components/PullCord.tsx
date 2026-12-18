"use client";
import { useEffect, useRef, useState } from "react";

/** The hanging lamp cord on the right edge: drag or click it to switch the lights. */
export default function PullCord() {
  const [pull, setPull] = useState(0);
  const [swing, setSwing] = useState(false);
  const start = useRef<number | null>(null);

  useEffect(() => {
    try {
      if (localStorage.getItem("lights") === "off") document.documentElement.classList.add("lights-off");
    } catch {}
  }, []);

  const toggle = () => {
    const off = document.documentElement.classList.toggle("lights-off");
    try {
      localStorage.setItem("lights", off ? "off" : "on");
    } catch {}
    setSwing(true);
    setTimeout(() => setSwing(false), 900);
  };

  const onDown = (e: React.PointerEvent) => {
    start.current = e.clientY;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (start.current === null) return;
    setPull(Math.max(0, Math.min(70, e.clientY - start.current)));
  };
  const onUp = () => {
    if (start.current === null) return;
    start.current = null;
    toggle();
    setPull(0);
  };

  return (
    <div className="pointer-events-none fixed right-6 top-0 z-30 hidden md:block" aria-hidden>
      <div
        className="flex flex-col items-center"
        style={{
          transformOrigin: "top center",
          animation: swing ? "cordSwing 0.9s cubic-bezier(.3,1.6,.5,1)" : undefined,
        }}
      >
        <div
          className="w-px bg-gradient-to-b from-[#b8b0a8] to-[#8a7f74]"
          style={{ height: 180 + pull, transition: start.current === null ? "height .6s cubic-bezier(.3,1.8,.5,1)" : "none" }}
        />
        <button
          aria-label="Toggle lights"
          title="Pull for lights"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          className="pointer-events-auto -mt-px h-7 w-3.5 cursor-grab touch-none rounded-full bg-gradient-to-b from-[#a0703f] to-[#5b3a1c] shadow-[0_4px_10px_rgba(0,0,0,.35)] active:cursor-grabbing"
        />
      </div>
      <style>{`@keyframes cordSwing{0%{transform:rotate(0)}30%{transform:rotate(6deg)}60%{transform:rotate(-4deg)}100%{transform:rotate(0)}}`}</style>
    </div>
  );
}
