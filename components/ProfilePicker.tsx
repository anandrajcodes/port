"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { profiles, type Profile } from "@/lib/profiles";
import { site } from "@/lib/data";

function Avatar({ p }: { p: Profile }) {
  const eye = <circle r="5" fill={p.face} />;
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
      <rect width="100" height="100" fill={p.bg} />
      <rect width="100" height="100" fill="url(#shine)" />
      <defs>
        <linearGradient id="shine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".18" />
          <stop offset=".6" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {p.glyph === "paper" ? (
        <g fill={p.face}>
          <rect x="22" y="22" width="56" height="10" />
          <rect x="22" y="40" width="26" height="36" opacity=".8" />
          {[40, 48, 56, 64, 72].map((y) => (
            <rect key={y} x="54" y={y} width="24" height="3" />
          ))}
        </g>
      ) : p.glyph === "search" ? (
        <g fill="none" stroke={p.face} strokeWidth="7" strokeLinecap="round">
          <circle cx="44" cy="44" r="17" />
          <path d="M57 57l16 16" />
        </g>
      ) : p.glyph === "code" ? (
        <g fill="none" stroke={p.face} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M36 34L20 50l16 16M64 34l16 16-16 16M56 28L44 72" />
        </g>
      ) : p.glyph === "soon" ? (
        <text x="50" y="64" textAnchor="middle" fontSize="40" fontWeight="700" fill={p.face}>?</text>
      ) : (
        <>
          <g transform="translate(36 42)">{eye}</g>
          <g transform="translate(64 42)">{eye}</g>
          <path d="M32 62q18 16 36 0" fill="none" stroke={p.face} strokeWidth="6" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

/** Netflix-style "Who's viewing?" screen. Each profile opens a different portfolio design. */
export default function ProfilePicker() {
  const router = useRouter();
  const [chosen, setChosen] = useState<string | null>(null);

  useEffect(() => {
    profiles.forEach((p) => !p.soon && router.prefetch(`/${p.slug}`));
  }, [router]);

  const pick = (p: Profile) => {
    setChosen(p.slug);
    try {
      localStorage.setItem("profile", p.slug);
    } catch {}
    setTimeout(() => router.push(`/${p.slug}`), 650);
  };

  return (
    <main
      id="main"
      className="relative grid min-h-[100svh] place-items-center overflow-hidden bg-[#141414] px-5 py-16 text-white"
    >
      <div className="absolute left-5 top-5 text-[13px] md:left-10 md:top-7">
        <b className="font-medium">{site.name}</b> <span className="text-white/45">· Portfolio</span>
      </div>
      <div className={`text-center transition-all duration-700 ease-expo ${chosen ? "scale-110 opacity-0" : "page-in"}`}>
        <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-medium tracking-[-0.02em]">Who&apos;s viewing?</h1>
        <p className="mt-2 text-[15px] text-white/45">Same portfolio, different designs. Pick one — you can switch any time.</p>
        <ul className="mt-12 flex flex-wrap justify-center gap-6 md:gap-9">
          {profiles.map((p, i) => (
            <li key={p.slug} className="page-in" style={{ animationDelay: `${120 + i * 90}ms` }}>
              <button onClick={() => !p.soon && pick(p)} disabled={p.soon} className="group disabled:cursor-not-allowed disabled:opacity-50 flex w-[118px] flex-col items-center outline-none md:w-[160px]">
                <span
                  className={`block aspect-square w-full overflow-hidden rounded-md outline outline-[3px] outline-offset-0 outline-transparent transition-all duration-300 group-hover:outline-white group-focus-visible:outline-white ${
                    chosen === p.slug ? "scale-110 outline-white" : ""
                  }`}
                >
                  <Avatar p={p} />
                </span>
                <span className="mt-3 text-[15px] text-white/55 transition-colors group-hover:text-white md:text-[17px]">
                  {p.name}
                </span>
                <span className="mt-1 hidden text-[12px] leading-snug text-white/35 opacity-0 transition-opacity group-hover:opacity-100 md:block">
                  {p.blurb}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mono mt-14 !text-[10px] text-white/35">
          Direct links: {profiles.filter((p) => !p.soon).map((p) => `/${p.slug}`).join("  ")}
        </p>
      </div>
    </main>
  );
}
