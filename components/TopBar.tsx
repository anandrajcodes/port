"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUI } from "./UIProvider";
import LocalTime from "./LocalTime";

export default function TopBar() {
  const { open } = useUI();
  const isHome = usePathname() === "/classic";

  const menuBtn = (
    <button onClick={() => open("menu")} className="pill group font-medium" aria-label="Open menu">
      <span className="flex flex-col gap-[3px]">
        <span className="block h-px w-3.5 bg-current transition-all duration-500 group-hover:w-2.5" />
        <span className="block h-px w-3.5 bg-current" />
        <span className="block h-px w-3.5 bg-current transition-all duration-500 group-hover:w-2.5" />
      </span>
      <span className="mono !text-[11px] !tracking-[0.14em]">Menu</span>
    </button>
  );

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 py-4 md:px-10 md:py-5">
      <div className="pointer-events-auto">
        {isHome ? (
          menuBtn
        ) : (
          <Link href="/classic#works" className="pill font-medium">
            <span aria-hidden>←</span> Back to the doors
          </Link>
        )}
      </div>
      <div className="pointer-events-auto">
        {isHome ? (
          <div className="pill hidden sm:inline-flex">
            <span className="text-muted">Local time</span>
            <LocalTime className="whitespace-nowrap font-medium tabular-nums" />
            <span className="text-muted">·</span>
            <LocalTime className="text-muted" date />
          </div>
        ) : (
          menuBtn
        )}
      </div>
    </header>
  );
}
