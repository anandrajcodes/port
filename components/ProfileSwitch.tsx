"use client";
import Link from "next/link";

/** Small "switch profile" pill shown on the alternate portfolio designs. */
export default function ProfileSwitch({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`fixed right-4 top-4 z-50 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12px] font-medium backdrop-blur-md transition-transform hover:-translate-y-0.5 ${className}`}
    >
      <span className="grid h-4 w-4 place-items-center rounded-[3px] bg-black/10 text-[9px]">⇄</span>
      Switch profile
    </Link>
  );
}
