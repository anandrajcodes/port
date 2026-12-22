"use client";
import { useRouter } from "next/navigation";
import { services, site } from "@/lib/data";
import { useUI } from "./UIProvider";
import { scrollToId } from "./SmoothScroll";

export default function MenuOverlay({ open }: { open: boolean }) {
  const { close, open: openPanel } = useUI();
  const router = useRouter();

  const items: { label: string; go: () => void }[] = [
    { label: "Home", go: () => router.push("/classic") },
    { label: "Switch profile", go: () => router.push("/") },
    ...services.map((s) => ({ label: s.title, go: () => router.push(`/${s.slug}`) })),
    {
      label: "My story",
      go: () => (location.pathname === "/classic" ? scrollToId("story") : router.push("/classic#story")),
    },
    { label: "Contact", go: () => setTimeout(() => openPanel("contact"), 50) },
  ];

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-[70] bg-[#1a1818] text-[#ece7e2] transition-[clip-path] duration-[900ms] ease-expo ${
        open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
      }`}
    >
      <div className="flex items-center justify-between px-5 py-5 md:px-16 md:py-8">
        <span className="text-sm font-medium">✦ {site.firstName}</span>
        <button
          onClick={close}
          className="mono inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 !text-[10px] hover:bg-white hover:text-black"
        >
          ✕ Close
        </button>
      </div>
      <nav className="px-5 md:px-16" data-lenis-prevent>
        <ul className="max-h-[calc(100dvh-110px)] overflow-y-auto pb-10">
          {items.map((it, i) => (
            <li
              key={it.label}
              className="transition-all duration-700 ease-expo"
              style={{
                transitionDelay: open ? `${150 + i * 55}ms` : "0ms",
                opacity: open ? 1 : 0,
                transform: open ? "none" : "translateY(30px)",
              }}
            >
              <button
                onClick={() => {
                  close();
                  it.go();
                }}
                className="group flex items-baseline gap-3 py-1 text-left md:py-1.5"
              >
                <span className="font-mono text-[10px] text-white/40">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[clamp(2rem,6.2vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em] text-white/85 transition-all duration-500 ease-expo group-hover:translate-x-3 group-hover:text-white">
                  {it.label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
