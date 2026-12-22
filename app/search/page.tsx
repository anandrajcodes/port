"use client";
import Image from "next/image";
import { useMemo, useState } from "react";
import { coding, cooking, education, poems, projects, roles, site, skillGroups, timeline } from "@/lib/data";
import { useUI } from "@/components/UIProvider";
import { useCodingStats } from "@/components/useCodingStats";
import ProfileSwitch from "@/components/ProfileSwitch";

type Tab = "All" | "Projects" | "Images" | "Skills" | "Stats" | "Timeline" | "Poetry";
const TABS: Tab[] = ["All", "Projects", "Images", "Skills", "Stats", "Timeline", "Poetry"];
const COLORS = ["#3d6fd8", "#d93f35", "#f0b400", "#3d6fd8", "#1f9d55", "#d93f35"];
const SUGGEST = ["anand raj projects", "anand raj education", "anand raj skills", "anand raj leetcode", "anand raj cooking", "hire anand raj"];

type Result = { tab: Tab; url: string; title: string; snippet: string; meta?: string; text: string; href?: string };

function Logo({ small = false }: { small?: boolean }) {
  const word = "AnandRaj";
  return (
    <span className={`select-none font-semibold tracking-[-0.04em] ${small ? "text-[26px]" : "text-[clamp(3.2rem,10vw,5.6rem)]"}`}>
      {word.split("").map((ch, i) => (
        <span key={i} style={{ color: COLORS[i % COLORS.length] }}>
          {ch}
        </span>
      ))}
    </span>
  );
}

function SearchBox({ q, setQ, onSubmit, big = false }: { q: string; setQ: (v: string) => void; onSubmit: () => void; big?: boolean }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className={`flex w-full items-center gap-3 rounded-full border border-[#dfe1e5] bg-white px-5 hover:shadow-[0_1px_6px_rgba(32,33,36,.28)] focus-within:shadow-[0_1px_6px_rgba(32,33,36,.28)] ${big ? "h-[52px] max-w-[600px]" : "h-[46px] max-w-[690px]"}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 fill-[#9aa0a6]" aria-hidden>
        <path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14" />
      </svg>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        aria-label="Search Anand's portfolio"
        placeholder="Search projects, skills, food…"
        className="h-full flex-1 bg-transparent text-[16px] text-[#202124] outline-none"
        autoFocus={big}
      />
      {q && (
        <button type="button" onClick={() => setQ("")} aria-label="Clear" className="text-[20px] text-[#70757a]">
          ×
        </button>
      )}
    </form>
  );
}

/** The whole portfolio as a search engine: home page, results with tabs, and a knowledge panel. */
export default function SearchPortfolio() {
  const { open } = useUI();
  const stats = useCodingStats();
  const [q, setQ] = useState("");
  const [query, setQuery] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("All");
  const [faq, setFaq] = useState<number | null>(null);
  const [photo, setPhoto] = useState<number | null>(null);

  const go = (text: string, t: Tab = "All") => {
    setQ(text);
    setQuery(text);
    setTab(t);
    window.scrollTo(0, 0);
  };

  const lc = stats?.leetcode.ok ? stats.leetcode.data : null;
  const cc = stats?.codechef.ok ? stats.codechef.data : null;
  const gh = stats?.github.ok ? stats.github.data : null;

  const results: Result[] = useMemo(() => {
    const r: Result[] = [
      ...Object.values(projects).map((p) => ({
        tab: "Projects" as Tab,
        url: p.live ? p.live.replace(/^https?:\/\//, "").replace(/\/$/, "").replace(/\//g, " › ") : `anandraj.dev › projects › ${p.slug}`,
        href: p.live,
        title: `${p.title} — ${p.subtitle}`,
        snippet: p.description,
        meta: [...(p.points ?? []), `Stack: ${p.stack.join(", ")}`].join(" · "),
        text: "",
      })),
      ...skillGroups.map((g) => ({
        tab: "Skills" as Tab,
        url: `anandraj.dev › skills › ${g.label.toLowerCase().replace(/\W+/g, "-")}`,
        title: `${g.label} skills — ${site.name}`,
        snippet: g.items.join(" · "),
        text: "",
      })),
      {
        tab: "Stats",
        url: `leetcode.com › u › ${coding.leetcode}`,
        title: `${coding.leetcode} — LeetCode profile`,
        snippet: lc
          ? `${lc.solved} problems solved · Easy ${lc.easy[0]}/${lc.easy[1]} · Medium ${lc.medium[0]}/${lc.medium[1]} · Hard ${lc.hard[0]}/${lc.hard[1]} · Ranking ${lc.ranking.toLocaleString("en-IN")}`
          : stats ? "Live stats unavailable right now." : "Fetching live stats…",
        text: "leetcode dsa problems solved",
      },
      {
        tab: "Stats",
        url: `codechef.com › users › ${coding.codechef}`,
        title: `${coding.codechef} — CodeChef profile`,
        snippet: cc ? `Rating ${cc.rating} (${cc.stars}★) · Highest ${cc.highest ?? "—"} · ${cc.solved ?? "—"} problems solved` : stats ? "Live stats unavailable right now." : "Fetching live stats…",
        text: "codechef rating competitive programming",
      },
      {
        tab: "Stats",
        url: `github.com › ${coding.github}`,
        title: `${coding.github} — GitHub`,
        snippet: gh ? `${gh.repos} public repositories · ${gh.followers} followers · on GitHub since ${gh.since}` : stats ? "Live stats unavailable right now." : "Fetching live stats…",
        text: "github repositories code",
      },
      ...timeline.map((t) => ({
        tab: "Timeline" as Tab,
        url: `anandraj.dev › story › ${t.year}`,
        title: `${t.year}: ${t.title}${t.future ? " (upcoming)" : ""}`,
        snippet: `${t.org}. ${t.points.join(" ")}`,
        text: "story journey timeline",
      })),
      {
        tab: "All",
        url: "anandraj.dev › education",
        title: `${education.college} — ${education.degree}`,
        snippet: `${education.years} · ${education.level} · CGPA ${education.cgpa}. Information Science and Engineering at DSCE, Bengaluru.`,
        text: "education college degree cgpa dsce university",
      },
      ...poems.map((p) => ({ tab: "Poetry" as Tab, url: "anandraj.dev › poetry", title: p.title, snippet: p.lines.filter(Boolean).slice(0, 3).join(" / "), text: "poem poetry" })),
    ];
    return r.map((x) => ({ ...x, text: `${x.text} ${x.title} ${x.snippet} ${x.meta ?? ""} ${x.tab}`.toLowerCase() }));
  }, [lc, cc, gh, stats]);

  const terms = (query ?? "").toLowerCase().replace(/anand|raj|hire/g, "").split(/\s+/).filter((w) => w.length > 1);
  const matches = (r: Result) => !terms.length || terms.some((w) => r.text.includes(w));
  const shown = results.filter((r) => (tab === "All" || r.tab === tab) && matches(r));
  const imagesMatch = !terms.length || terms.some((w) => "cooking food images photos dish kitchen".includes(w));
  const wantsContact = (query ?? "").toLowerCase().includes("hire") || (query ?? "").toLowerCase().includes("contact");

  const FAQ = [
    ["Who is Anand Raj?", `${site.name} is a ${education.level.toLowerCase()} Information Science and Engineering student at ${education.college}, ${site.location}. He is a ${roles.slice(0, 3).join(", ").toLowerCase()}.`],
    ["What is Anand Raj's CGPA?", `${education.cgpa} (${education.years}).`],
    ["Is Anand Raj open to internships?", "Yes — he's looking for internships and collaborations in full-stack development and AI/ML. Use the Contact button to reach him."],
    ["What does Anand Raj do outside coding?", "He cooks (see the Images tab) and writes poetry."],
  ];

  if (query === null)
    return (
      <main id="main" className="flex min-h-[100svh] flex-col bg-white font-sans text-[#202124]">
        <ProfileSwitch className="border border-[#dadce0] bg-white text-[#3c4043]" />
        <div className="page-in flex flex-1 flex-col items-center justify-center px-5 pb-24">
          <Logo />
          <div className="mt-8 flex w-full justify-center">
            <SearchBox q={q} setQ={setQ} onSubmit={() => go(q)} big />
          </div>
          <div className="mt-7 flex gap-3">
            <button onClick={() => go(q)} className="rounded bg-[#f8f9fa] px-4 py-2 text-[14px] text-[#3c4043] hover:border hover:border-[#dadce0] hover:shadow-sm">
              Search Anand
            </button>
            <button onClick={() => go("")} className="rounded bg-[#f8f9fa] px-4 py-2 text-[14px] text-[#3c4043] hover:border hover:border-[#dadce0] hover:shadow-sm">
              I&apos;m Feeling Curious
            </button>
          </div>
          <div className="mt-8 flex max-w-[640px] flex-wrap justify-center gap-2">
            {SUGGEST.map((s) => (
              <button key={s} onClick={() => go(s, s.includes("cooking") ? "Images" : "All")} className="rounded-full border border-[#dadce0] px-3 py-1.5 text-[13px] text-[#3c4043] hover:bg-[#f1f3f4]">
                🔍 {s}
              </button>
            ))}
          </div>
        </div>
        <footer className="bg-[#f2f2f2] px-6 py-3 text-[14px] text-[#70757a]">
          {site.location} · <button onClick={() => open("contact")} className="hover:underline">Contact</button> ·{" "}
          <a href="/" className="hover:underline">Switch profile</a>
        </footer>
      </main>
    );

  return (
    <main id="main" className="min-h-[100svh] bg-white font-sans text-[#202124]">
      <ProfileSwitch className="border border-[#dadce0] bg-white text-[#3c4043]" />
      <header className="border-b border-[#ebebeb] px-4 pt-5 md:px-8">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pr-36 md:pr-40">
          <button onClick={() => setQuery(null)} aria-label="Search home">
            <Logo small />
          </button>
          <div className="w-full flex-1 md:w-auto">
            <SearchBox q={q} setQ={setQ} onSubmit={() => go(q, tab)} />
          </div>
        </div>
        <nav className="mt-3 flex gap-5 overflow-x-auto text-[14px] md:ml-[168px]">
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`border-b-[3px] px-1 pb-2.5 ${tab === t ? "border-[#3d6fd8] text-[#3d6fd8]" : "border-transparent text-[#5f6368] hover:text-[#202124]"}`}>
              {t}
            </button>
          ))}
        </nav>
      </header>

      <div className="grid gap-10 px-4 py-5 md:px-8 lg:grid-cols-[minmax(0,650px)_minmax(0,370px)] lg:pl-[200px]">
        <section>
          <p className="mb-5 text-[14px] text-[#70757a]">
            About {tab === "Images" ? cooking.length : shown.length} results ({(0.21 + shown.length / 100).toFixed(2)} seconds)
          </p>

          {wantsContact && tab === "All" && (
            <div className="mb-7 rounded-xl border border-[#dadce0] p-5">
              <p className="text-[20px]">Hire {site.name}</p>
              <p className="mt-1 text-[14px] text-[#4d5156]">Open to internships, collaborations and freelance projects.</p>
              <button onClick={() => open("contact")} className="mt-3 rounded-full bg-[#3d6fd8] px-5 py-2 text-[14px] font-medium text-white hover:bg-[#2f5bb8]">
                Get in touch
              </button>
            </div>
          )}

          {(tab === "Images" || (tab === "All" && imagesMatch)) && (
            <div className="mb-8">
              {tab === "All" && <p className="mb-3 text-[20px]">Images — from Anand&apos;s kitchen</p>}
              <div className={`grid gap-2 ${tab === "Images" ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-3 sm:grid-cols-5"}`}>
                {(tab === "Images" ? cooking : cooking.slice(0, 5)).map((c, i) => (
                  <button key={c.src} onClick={() => setPhoto(i)} className="group text-left">
                    <div className="relative aspect-square overflow-hidden rounded-lg">
                      <Image src={c.src} alt={c.caption} fill sizes="200px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    {tab === "Images" && <p className="mt-1 truncate text-[12px] text-[#4d5156]">{c.caption}</p>}
                  </button>
                ))}
              </div>
              {tab === "All" && (
                <button onClick={() => setTab("Images")} className="mt-3 w-full rounded-full border border-[#dadce0] py-2 text-[14px] text-[#3c4043] hover:bg-[#f8f9fa]">
                  View all {cooking.length} images →
                </button>
              )}
            </div>
          )}

          {tab === "All" && !terms.length && (
            <div className="mb-8">
              <p className="mb-2 text-[20px]">People also ask</p>
              {FAQ.map(([qq, a], i) => (
                <div key={qq} className="border-b border-[#dadce0]">
                  <button onClick={() => setFaq(faq === i ? null : i)} className="flex w-full items-center justify-between py-3.5 text-left text-[16px]">
                    {qq} <span className={`transition-transform ${faq === i ? "rotate-180" : ""}`}>⌄</span>
                  </button>
                  {faq === i && <p className="pb-4 text-[14px] leading-relaxed text-[#4d5156]">{a}</p>}
                </div>
              ))}
            </div>
          )}

          {tab !== "Images" && (
            <ol className="space-y-8">
              {shown.map((r) => (
                <li key={r.title}>
                  <p className="text-[12px] text-[#4d5156]">{r.url}</p>
                  <h3 className="text-[20px] leading-snug text-[#1a0dab]">
                    {r.href ? (
                      <a href={r.href} target="_blank" rel="noreferrer" className="hover:underline">
                        {r.title} ↗
                      </a>
                    ) : (
                      r.title
                    )}
                  </h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-[#4d5156]">{r.snippet}</p>
                  {r.meta && <p className="mt-1 text-[13px] leading-relaxed text-[#70757a]">{r.meta}</p>}
                </li>
              ))}
              {!shown.length && (
                <li className="text-[15px]">
                  {tab === "Poetry" && !poems.length ? (
                    <p>No poems published yet — add them to <code>poems</code> in lib/data.ts.</p>
                  ) : (
                    <>
                      <p>
                        Your search — <b>{query}</b> — did not match anything in this tab.
                      </p>
                      <button onClick={() => go("", "All")} className="mt-2 text-[#1a0dab] hover:underline">
                        Show everything
                      </button>
                    </>
                  )}
                </li>
              )}
            </ol>
          )}
        </section>

        {/* Knowledge panel */}
        <aside className="h-fit rounded-xl border border-[#dadce0] lg:sticky lg:top-5">
          <div className="relative h-[220px] overflow-hidden rounded-t-xl bg-[#f1f3f4]">
            <Image src={site.photo} alt={site.name} fill sizes="370px" className="object-contain object-bottom mix-blend-multiply" />
          </div>
          <div className="p-5">
            <h2 className="text-[28px] leading-tight">{site.name}</h2>
            <p className="text-[14px] text-[#70757a]">Engineering student · {roles[0]}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button onClick={() => open("contact")} className="rounded-full bg-[#3d6fd8] px-4 py-1.5 text-[14px] font-medium text-white">Contact</button>
              <button onClick={() => open("card")} className="rounded-full border border-[#dadce0] px-4 py-1.5 text-[14px] text-[#3d6fd8]">Ability card</button>
            </div>
            <p className="mt-4 border-t border-[#ebebeb] pt-4 text-[14px] leading-relaxed text-[#4d5156]">
              {site.name} is an Information Science engineering student at {education.college} who builds full-stack web apps and
              AI/ML projects. He also cooks and writes poetry.
            </p>
            <dl className="mt-4 space-y-1.5 text-[14px]">
              {[
                ["Education", `${education.degree}, ${education.short}`],
                ["Years", education.years],
                ["CGPA", education.cgpa],
                ["Based in", site.location],
                ["Projects", `${Object.keys(projects).length}`],
                ["LeetCode", lc ? `${lc.solved} solved` : "…"],
                ["CodeChef", cc ? `${cc.rating} rating` : "…"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="inline font-semibold">{k}: </dt>
                  <dd className="inline text-[#4d5156]">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[14px] font-semibold">Profiles</p>
            <div className="mt-2 flex flex-wrap gap-3 text-[14px]">
              {site.socials.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="text-[#1a0dab] hover:underline">
                  {s.label}
                </a>
              ))}
            </div>
            <p className="mt-4 text-[14px] font-semibold">Searches related to Anand</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {["projects", "skills", "leetcode", "cooking", "timeline"].map((s) => (
                <button key={s} onClick={() => go(`anand raj ${s}`, s === "cooking" ? "Images" : s === "leetcode" ? "Stats" : s === "timeline" ? "Timeline" : "All")} className="rounded-full bg-[#f1f3f4] px-3 py-1 text-[13px] hover:bg-[#e8eaed]">
                  {s}
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {photo !== null && (
        <div role="dialog" aria-label="Photo" onClick={() => setPhoto(null)} className="fixed inset-0 z-[85] grid place-items-center bg-black/85 p-4">
          <div className="relative h-[85svh] w-[min(92vw,1000px)]">
            <Image src={cooking[photo].src} alt={cooking[photo].caption} fill sizes="92vw" className="object-contain" />
          </div>
          <p className="absolute bottom-5 text-[12px] text-white/70">{cooking[photo].caption} · click anywhere to close</p>
        </div>
      )}
    </main>
  );
}
