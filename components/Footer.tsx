"use client";
import Link from "next/link";
import { services, site } from "@/lib/data";
import { useUI } from "./UIProvider";
import { scrollToId } from "./SmoothScroll";
import LocalTime from "./LocalTime";

export default function Footer() {
  const { open } = useUI();
  const toTop = () => {
    const l = (window as unknown as { __lenis?: { scrollTo(t: number): void } }).__lenis;
    if (l) l.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="relative rounded-t-[32px] bg-[#1a1818] px-5 pb-8 pt-24 text-[#ece7e2] md:px-16">
      <p className="mono flex items-center gap-2 !text-[10px] text-white/60">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Open to internships &amp; collaborations
      </p>
      <h2 className="mt-6 text-[clamp(2.8rem,7vw,5.6rem)] font-semibold leading-[1] tracking-tightest">
        Need something built?
        <br />
        <span className="text-white/45">Let&apos;s make it happen.</span>
      </h2>
      <p className="mt-8 max-w-[52ch] text-[16px] leading-relaxed text-white/65">
        I&apos;m an engineering student open to internships, collaborations and small projects: websites, web apps, ML
        prototypes and interfaces. Tell me what you have in mind.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <button onClick={() => open("contact")} className="btn-primary !bg-[#ece7e2] !text-[#1a1818]">
          Hire me <span className="arrow !bg-[#1a1818] !text-[#ece7e2]">→</span>
        </button>
        <Link
          href="/classic#works"
          onClick={(e) => {
            if (location.pathname === "/classic") {
              e.preventDefault();
              scrollToId("works");
            }
          }}
          className="btn-ghost !border-white/20 hover:!bg-white hover:!text-black"
        >
          See my work
        </Link>
      </div>

      <div className="mt-24 grid gap-10 border-t border-white/10 pt-10 text-[14px] sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="mono mb-4 !text-[10px] text-white/45">Work</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/${s.slug}`} className="hover:text-white/60">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mono mb-4 !text-[10px] text-white/45">Navigate</p>
          <ul className="space-y-2">
            <li>
              <Link href="/classic" className="hover:text-white/60">Home</Link>
            </li>
            <li>
              <Link href="/classic#story" className="hover:text-white/60">My story</Link>
            </li>
            <li>
              <button onClick={() => open("contact")} className="hover:text-white/60">Contact</button>
            </li>
            {site.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noreferrer" className="hover:text-white/60">{s.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mono mb-4 !text-[10px] text-white/45">Status</p>
          <ul className="space-y-2 text-white/85">
            <li>Open to internships</li>
            <li>{site.location}</li>
            <li>
              Local time <LocalTime />
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 text-[12px] text-white/45">
        <p>© {new Date().getFullYear()} {site.name}. Designed and built by {site.firstName}.</p>
        <button onClick={toTop} className="hover:text-white">Back to top ↑</button>
      </div>
    </footer>
  );
}
