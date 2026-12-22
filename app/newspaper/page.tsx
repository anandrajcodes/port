"use client";
import Image from "next/image";
import { Playfair_Display, Lora } from "next/font/google";
import { useState } from "react";
import { coding, cooking, education, poems, projects, roles, site, skillGroups, timeline } from "@/lib/data";
import { useUI } from "@/components/UIProvider";
import { useCodingStats } from "@/components/useCodingStats";
import ProfileSwitch from "@/components/ProfileSwitch";

const display = Playfair_Display({ subsets: ["latin"], weight: ["400", "700", "900"], style: ["normal", "italic"] });
const body = Lora({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"] });

const INK = "#1b1b1b";
const Rule = ({ double = false }: { double?: boolean }) => (
  <div className={double ? "my-3 border-y-[3px] border-double border-[#1b1b1b] py-[1px]" : "my-3 border-t border-[#1b1b1b]"} />
);
const Kicker = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-1 font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-[#8b1a1a]">{children}</p>
);
const SectionHead = ({ children, id }: { children: React.ReactNode; id?: string }) => (
  <div id={id} className="mb-4 mt-10 scroll-mt-6">
    <div className="border-t-[3px] border-[#1b1b1b]" />
    <h2 className={`${display.className} mt-1 text-center text-[clamp(1.4rem,3vw,2rem)] font-black uppercase tracking-[0.08em]`}>{children}</h2>
    <div className="border-t border-[#1b1b1b]" />
  </div>
);

/** The whole portfolio as a broadsheet newspaper. */
export default function NewspaperPortfolio() {
  const { open } = useUI();
  const stats = useCodingStats();
  const [photo, setPhoto] = useState<number | null>(null);
  const list = Object.values(projects);
  const [lead, ...rest] = list;
  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: site.timezone });
  const lc = stats?.leetcode.ok ? stats.leetcode.data : null;
  const cc = stats?.codechef.ok ? stats.codechef.data : null;
  const gh = stats?.github.ok ? stats.github.data : null;

  return (
    <main
      id="main"
      className={`${body.className} min-h-[100svh] bg-[#f3eee3] px-3 pb-6 pt-16 md:px-8`}
      style={{ color: INK, backgroundImage: "radial-gradient(rgba(0,0,0,.035) 1px, transparent 1px)", backgroundSize: "3px 3px" }}
    >
      <ProfileSwitch className="bg-[#1b1b1b] text-[#f3eee3]" />
      <div className="page-in mx-auto max-w-[1200px]">
        {/* Masthead */}
        <div className="flex items-end justify-between gap-4 font-sans text-[10px] uppercase tracking-[0.15em] md:text-[11px]">
          <span>Vol. III · No. {education.cgpa.replace(".", "")}</span>
          <span className="hidden sm:block">{site.location} Edition</span>
          <span>Price: one internship</span>
        </div>
        <Rule double />
        <h1 className={`${display.className} text-center text-[clamp(2.6rem,9vw,7.5rem)] font-black leading-[0.9] tracking-[-0.02em]`}>
          The Anand Raj Times
        </h1>
        <p className={`${display.className} mt-2 text-center text-[clamp(.9rem,1.6vw,1.1rem)] italic`}>
          &ldquo;All the code that&apos;s fit to ship&rdquo;
        </p>
        <Rule double />
        <nav className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1 font-sans text-[11px] font-semibold uppercase tracking-[0.15em]">
          <span>{today}</span>
          <div className="flex flex-wrap gap-x-5">
            {[
              ["projects", "Projects"],
              ["education", "Education"],
              ["skills", "Skills"],
              ["markets", "Coding stats"],
              ["archives", "Timeline"],
              ["food", "Food"],
              ["poetry", "Poetry"],
              ["classifieds", "Contact"],
            ].map(([id, label]) => (
              <a key={id} href={`#${id}`} className="hover:text-[#8b1a1a]">
                {label}
              </a>
            ))}
          </div>
        </nav>
        <Rule />

        {/* Front page */}
        <section className="grid gap-6 lg:grid-cols-[1fr_2fr_1fr]">
          <aside className="order-2 border-[#1b1b1b] lg:order-1 lg:border-r lg:pr-6">
            <Kicker>Profile</Kicker>
            <h3 className={`${display.className} text-[22px] font-bold leading-tight`}>Who is Anand Raj?</h3>
            <p className="mt-2 text-[14px] leading-relaxed">
              A {education.level.toLowerCase()} student of {education.degree.replace("B.E. ", "")} at {education.college},
              class of 2028. Describes himself as a {roles.slice(0, 4).join(", ").toLowerCase()}, and, on weekends,{" "}
              {roles.slice(5).join(" and ").toLowerCase()}.
            </p>
            <div className="mt-4 border border-[#1b1b1b] p-3 text-center">
              <p className="font-sans text-[10px] font-bold uppercase tracking-[0.2em]">Report card</p>
              <p className={`${display.className} text-[44px] font-black leading-none`}>{education.cgpa}</p>
              <p className="font-sans text-[10px] uppercase tracking-[0.15em]">CGPA · {education.years}</p>
            </div>
            <ul className="mt-4 space-y-1 font-sans text-[12px]">
              {site.socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-[#8b1a1a]">
                    {s.label} — @{coding.github}
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          <article className="order-1 lg:order-2">
            <Kicker>Exclusive · Bengaluru</Kicker>
            <h2 className={`${display.className} text-[clamp(2rem,4.6vw,3.6rem)] font-black leading-[0.95] tracking-[-0.01em]`}>
              Engineering Student Builds Software That Reads Labels, Recommends Crops and Takes Attendance
            </h2>
            <p className={`${display.className} mt-3 text-[18px] italic leading-snug`}>
              Third-year ISE student at DSCE turns coursework curiosity into full-stack and AI projects — and is now open to internships.
            </p>
            <p className="mt-2 font-sans text-[11px] uppercase tracking-[0.15em]">By our staff reporter · {site.location}</p>
            <figure className="mt-4 border border-[#1b1b1b] bg-[#e9e2d3] p-2">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={site.photo} alt={site.name} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-contain object-bottom mix-blend-multiply grayscale contrast-125" />
              </div>
              <figcaption className="mt-2 text-[12px] italic">
                {site.name}, pictured in {site.location.split(",")[0]}, says he enjoys &ldquo;building useful digital products.&rdquo;
              </figcaption>
            </figure>
            <div className="mt-4 columns-1 gap-6 text-[15px] leading-relaxed sm:columns-2 [&>p]:mb-3">
              <p className="first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-[64px] first-letter:font-black first-letter:leading-[0.8]">
                {site.firstName} started his B.E. at {education.college} in 2024. Two years in, his projects span React and
                Next.js front-ends, Node and FastAPI back-ends, and machine-learning pipelines built with Scikit-learn, OpenCV and spaCy.
              </p>
              <p>
                His flagship project, {lead.title}, {lead.description.charAt(0).toLowerCase() + lead.description.slice(1)}
              </p>
              <p>
                Outside the editor he solves algorithm problems on LeetCode and CodeChef, cooks, and writes poetry. He is
                currently looking for internships and collaborations.{" "}
                <button onClick={() => open("contact")} className="font-semibold underline underline-offset-2 hover:text-[#8b1a1a]">
                  Contact the subject →
                </button>
              </p>
            </div>
          </article>

          <aside className="order-3 border-[#1b1b1b] lg:border-l lg:pl-6">
            <Kicker>Weather</Kicker>
            <p className="text-[14px]">Bengaluru: pleasant, with a high chance of commits.</p>
            <Rule />
            <Kicker>In brief</Kicker>
            <ul className="space-y-3 text-[14px] leading-snug">
              {[...timeline].reverse().map((t) => (
                <li key={t.year}>
                  <b className={`${display.className} text-[16px]`}>{t.year}:</b> {t.title}
                  {t.future && <i className="text-[#8b1a1a]"> (forecast)</i>}
                </li>
              ))}
            </ul>
            <Rule />
            <button onClick={() => open("card")} className="w-full border-2 border-[#1b1b1b] p-3 text-left hover:bg-[#1b1b1b] hover:text-[#f3eee3]">
              <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em]">Collectible insert</span>
              <span className={`${display.className} block text-[18px] font-bold`}>Open the ability card ✦</span>
            </button>
          </aside>
        </section>

        {/* Projects */}
        <SectionHead id="projects">Projects &amp; Developments</SectionHead>
        <section className="grid gap-x-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <article key={p.slug} className={`border-[#1b1b1b] py-4 ${i < list.length - 1 ? "border-b" : ""} lg:[&:nth-last-child(-n+1)]:border-b-0`}>
              <Kicker>{p.eyebrow}</Kicker>
              <h3 className={`${display.className} text-[22px] font-bold leading-tight`}>{p.title}</h3>
              <p className="text-[13px] italic">{p.subtitle}</p>
              <p className="mt-2 text-[14px] leading-relaxed">{p.description}</p>
              {p.points && (
                <ul className="mt-2 list-['–_'] space-y-1 pl-4 text-[13px]">
                  {p.points.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              )}
              <p className="mt-2 font-sans text-[11px] uppercase tracking-[0.1em] text-[#5a5a5a]">Built with: {p.stack.join(", ")}</p>
              {p.live && (
                <a href={p.live} target="_blank" rel="noreferrer" className="mt-2 inline-block font-sans text-[12px] font-bold uppercase tracking-[0.12em] text-[#8b1a1a] underline underline-offset-2">
                  Read online: {p.live.replace(/^https?:\/\//, "").replace(/\/$/, "")} ↗
                </a>
              )}
            </article>
          ))}
        </section>

        <div className="grid gap-x-8 lg:grid-cols-2">
          {/* Education */}
          <div>
            <SectionHead id="education">Education</SectionHead>
            <p className={`${display.className} text-[24px] font-bold`}>{education.college}</p>
            <p className="text-[15px]">{education.degree}</p>
            <p className="mt-1 font-sans text-[12px] uppercase tracking-[0.15em]">
              {education.years} · {education.level} · CGPA {education.cgpa}
            </p>
          </div>
          {/* Skills as classifieds */}
          <div>
            <SectionHead id="skills">Skills Directory</SectionHead>
            <div className="grid grid-cols-2 gap-3">
              {skillGroups.map((g) => (
                <div key={g.label} className="border border-[#1b1b1b] p-2.5">
                  <p className="font-sans text-[10px] font-bold uppercase tracking-[0.2em]">{g.label}</p>
                  <p className="mt-1 text-[13px] leading-snug">{g.items.join(" · ")}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Coding stats as market table */}
        <SectionHead id="markets">Markets: Problem-Solving Index</SectionHead>
        <p className="mb-3 text-center font-sans text-[11px] uppercase tracking-[0.15em]">
          Live figures · {stats ? `updated ${new Date(stats.fetchedAt).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}` : "fetching…"}
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse font-sans text-[13px]">
            <thead>
              <tr className="border-y-2 border-[#1b1b1b] text-left text-[11px] uppercase tracking-[0.12em]">
                <th className="py-2">Exchange</th>
                <th>Handle</th>
                <th>Headline figure</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody className="[&>tr]:border-b [&>tr]:border-[#1b1b1b]/30 [&_td]:py-2.5">
              <tr>
                <td className="font-bold">LeetCode</td>
                <td>@{coding.leetcode}</td>
                <td className="tabular-nums">{lc ? `${lc.solved} solved ▲` : stats ? "unavailable" : "…"}</td>
                <td className="tabular-nums">{lc ? `Easy ${lc.easy[0]} · Medium ${lc.medium[0]} · Hard ${lc.hard[0]} · Rank ${lc.ranking.toLocaleString("en-IN")}` : "—"}</td>
              </tr>
              <tr>
                <td className="font-bold">CodeChef</td>
                <td>@{coding.codechef}</td>
                <td className="tabular-nums">{cc ? `${cc.rating} (${cc.stars}★)` : stats ? "unavailable" : "…"}</td>
                <td className="tabular-nums">{cc ? `Highest ${cc.highest ?? "—"} · ${cc.solved ?? "—"} solved` : "—"}</td>
              </tr>
              <tr>
                <td className="font-bold">GitHub</td>
                <td>@{coding.github}</td>
                <td className="tabular-nums">{gh ? `${gh.repos} repos` : stats ? "unavailable" : "…"}</td>
                <td className="tabular-nums">{gh ? `${gh.followers} followers · since ${gh.since}` : "—"}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Timeline */}
        <SectionHead id="archives">From the Archives</SectionHead>
        <div className="grid gap-6 md:grid-cols-5">
          {[...timeline].reverse().map((t) => (
            <div key={t.year} className="border-t-2 border-[#1b1b1b] pt-2">
              <p className={`${display.className} text-[34px] font-black leading-none`}>{t.year}</p>
              <p className="mt-1 font-sans text-[10px] font-bold uppercase tracking-[0.15em] text-[#8b1a1a]">{t.future ? "Forecast" : t.org}</p>
              <p className={`${display.className} mt-1 text-[17px] font-bold leading-tight`}>{t.title}</p>
              <ul className="mt-1 space-y-1 text-[13px] leading-snug">
                {t.points.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Food section */}
        <SectionHead id="food">Food Section: From His Kitchen</SectionHead>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {cooking.map((c, i) => (
            <button key={c.src} onClick={() => setPhoto(i)} className="group border border-[#1b1b1b] bg-[#e9e2d3] p-1.5 text-left">
              <div className="relative aspect-square overflow-hidden">
                <Image src={c.src} alt={c.caption} fill sizes="25vw" className="object-cover grayscale-[60%] sepia-[.25] transition duration-500 group-hover:grayscale-0 group-hover:sepia-0" />
              </div>
              <p className="mt-1 text-[11px] italic">Fig. {i + 1} — {c.caption}</p>
            </button>
          ))}
        </div>

        {/* Poetry */}
        <SectionHead id="poetry">Literary Corner</SectionHead>
        {poems.length ? (
          <div className="grid gap-6 md:grid-cols-2">
            {poems.map((p) => (
              <div key={p.title} className="border border-[#1b1b1b] p-5">
                <h3 className={`${display.className} text-[22px] font-bold italic`}>{p.title}</h3>
                {p.lines.map((l, k) => (
                  <p key={k} className="text-[15px] leading-relaxed">{l || "\u00a0"}</p>
                ))}
              </div>
            ))}
          </div>
        ) : (
          <p className={`${display.className} text-center text-[18px] italic`}>
            Poems by {site.firstName} will appear in a forthcoming edition. (Add them to <code className="font-mono text-[13px] not-italic">poems</code> in lib/data.ts.)
          </p>
        )}

        {/* Classifieds / contact */}
        <SectionHead id="classifieds">Classifieds</SectionHead>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="border-2 border-[#1b1b1b] p-5 md:col-span-2">
            <p className="font-sans text-[10px] font-bold uppercase tracking-[0.2em]">Wanted</p>
            <p className={`${display.className} mt-1 text-[clamp(1.6rem,3.4vw,2.4rem)] font-black leading-tight`}>
              Internship or collaboration sought by motivated engineering student.
            </p>
            <p className="mt-2 text-[14px]">Full-stack · AI/ML · Computer vision. Serious enquiries only (and friendly ones too).</p>
            <button onClick={() => open("contact")} className="mt-4 border-2 border-[#1b1b1b] bg-[#1b1b1b] px-5 py-2.5 font-sans text-[13px] font-bold uppercase tracking-[0.15em] text-[#f3eee3] hover:bg-transparent hover:text-[#1b1b1b]">
              Reply to this ad
            </button>
          </div>
          <div className="border border-[#1b1b1b] p-5 text-[14px]">
            <p className="font-sans text-[10px] font-bold uppercase tracking-[0.2em]">Also available</p>
            <p className="mt-1">Home-cooked meals — see the Food section.</p>
            <p className="mt-3 font-sans text-[10px] font-bold uppercase tracking-[0.2em]">Lost &amp; found</p>
            <p className="mt-1">Found: one semicolon. Owner may claim at the GitHub desk.</p>
          </div>
        </div>

        <Rule double />
        <p className="pb-6 text-center font-sans text-[11px] uppercase tracking-[0.15em]">
          © {new Date().getFullYear()} The Anand Raj Times · Printed in {site.location} ·{" "}
          <a href="/" className="underline">switch edition</a>
        </p>
      </div>

      {photo !== null && (
        <div role="dialog" aria-label="Photo" onClick={() => setPhoto(null)} className="fixed inset-0 z-[85] grid place-items-center bg-black/85 p-4">
          <div className="relative h-[85svh] w-[min(92vw,1000px)]">
            <Image src={cooking[photo].src} alt={cooking[photo].caption} fill sizes="92vw" className="object-contain" />
          </div>
          <p className="absolute bottom-5 font-sans text-[12px] text-white/70">{cooking[photo].caption} · click anywhere to close</p>
        </div>
      )}
    </main>
  );
}
