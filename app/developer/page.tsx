"use client";
import "./design2.css";
import Image from "next/image";
import { DM_Mono, Manrope } from "next/font/google";
import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ChefHat,
  Cloud,
  Code2,
  Database,
  ExternalLink,
  Feather,
  Layers,
  Menu,
  Sparkles,
  Trophy,
  Wrench,
  X,
} from "lucide-react";
import { coding, cooking, education, poems, projects, site, skillGroups, timeline } from "@/lib/data";
import { useCodingStats } from "@/components/useCodingStats";
import ProfileSwitch from "@/components/ProfileSwitch";

const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });
const dmMono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"] });

const ICONS = [Code2, Layers, Layers, Database, Sparkles, Wrench, Cloud];
const linkedin = site.socials.find((s) => s.label === "LinkedIn")?.href;
const github = `https://github.com/${coding.github}`;

// Opens Gmail compose in the browser with the message pre-filled.
const gmail = ({ subject = "", body = "" } = {}) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/** Design 2: dark developer portfolio (mint accent, Manrope + DM Mono), fed by the shared data. */
export default function DeveloperPortfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [photo, setPhoto] = useState<number | null>(null);
  const stats = useCodingStats();
  const list = Object.values(projects);
  const lc = stats?.leetcode.ok ? stats.leetcode.data : null;
  const cc = stats?.codechef.ok ? stats.codechef.data : null;
  const gh = stats?.github.ok ? stats.github.data : null;

  const nav: [string, string][] = [
    ["About", "#about"],
    ["Stack", "#stack"],
    ["Journey", "#experience"],
    ["Projects", "#projects"],
    ["Stats", "#stats"],
    ["Life", "#life"],
    ["Contact", "#contact"],
  ];

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const url = gmail({
      subject: String(d.get("subject") || ""),
      body: `From: ${d.get("name")} (${d.get("email")})\n\n${d.get("message")}`,
    });
    const w = window.open(url, "_blank", "noopener,noreferrer");
    if (w) setSent(true);
    else window.location.assign(url);
  };

  return (
    <div className={`d2 min-h-[100svh] ${manrope.className}`} style={{ ["--mono" as string]: dmMono.style.fontFamily }}>
      <ProfileSwitch className="!bottom-5 !left-5 !right-auto !top-auto border border-[#292a2d] bg-[#141416] text-[#a9f0d0]" />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Anand Raj home">
          &lt;anand<span>/</span>&gt;
        </a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a className="resume-nav" href={site.resume} download>
            Resume <ArrowDown size={15} />
          </a>
        </nav>
      </header>

      <main id="main">
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="pulse" /> Open to internships &amp; software opportunities
            </div>
            <p className="eyebrow">ANAND RAJ · SOFTWARE DEVELOPER</p>
            <h1>
              Building <span>useful</span>
              <br />
              <span>software</span> that solves real problems.
            </h1>
            <p className="hero-description">
              I build practical web applications and AI-powered projects, combining clean interfaces, reliable APIs, thoughtful
              data handling, and machine learning.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">
                View projects <ArrowUpRight size={17} />
              </a>
              <a className="button secondary" href={site.resume} download>
                Download resume <ArrowDown size={16} />
              </a>
            </div>
            <div className="social-links">
              {site.socials.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noreferrer">
                  {s.label} <ArrowUpRight size={13} />
                </a>
              ))}
              <a href={gmail()} target="_blank" rel="noreferrer">
                Email <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait-frame">
              <Image src="/images/anand-square.jpg" alt="Anand Raj portrait" fill sizes="405px" priority className="!z-[2] object-cover object-[center_25%]" />
            </div>
            <div className="float-card float-top">
              <span className="float-icon">
                <Code2 size={19} />
              </span>
              <div>
                <strong>Developer Focus</strong>
                <small>Web · AI · Problem Solving</small>
              </div>
            </div>
            <div className="float-card float-bottom">
              <span className="float-icon">
                <ArrowUpRight size={19} />
              </span>
              <div>
                <strong>CGPA {education.cgpa}</strong>
                <small>{education.short} · {education.years}</small>
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap content-section about-section" id="about">
          <p className="section-label">01 / ABOUT</p>
          <h2>
            Curious by nature.
            <br />
            <span>Builder by practice.</span>
          </h2>
          <div className="about-copy">
            <p>
              I&apos;m a {education.level.toLowerCase()} Information Science and Engineering student at {education.college} who
              enjoys turning ideas into working software. I&apos;m interested in full-stack development, data-driven applications,
              and AI tools that solve concrete problems.
            </p>
            <p>
              My projects have given me hands-on practice with React, Node.js, Python, REST APIs, databases, authentication, OCR,
              and machine learning. Away from the keyboard I cook and write poetry.
            </p>
          </div>
        </section>

        <section className="section-wrap content-section" id="stack">
          <p className="section-label">02 / STACK</p>
          <h2>
            Tools I use to <span>build.</span>
          </h2>
          <p className="section-intro">Grouped by where they fit into a system.</p>
          <div className="skill-grid">
            {skillGroups.map(({ label, items }, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <article className="skill-card" key={label}>
                  <h3>
                    <Icon size={18} />
                    {label}
                  </h3>
                  <div className="tags">
                    {items.map((item) => (
                      <span className="tag" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
            <article className="skill-card">
              <h3>
                <Code2 size={18} />
                Core Concepts
              </h3>
              <div className="tags">
                {["DSA", "OOP", "DBMS", "Computer Vision", "Machine Learning", "UI/UX", "Responsive web"].map((x) => (
                  <span className="tag" key={x}>
                    {x}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section className="section-wrap content-section" id="experience">
          <p className="section-label">03 / JOURNEY</p>
          <h2>
            Learning through <span>building.</span>
          </h2>
          <div className="grid gap-4">
            {timeline.map((t) => (
              <article className="experience-card" key={t.year}>
                <div className="experience-head">
                  <div>
                    <h3>{t.title}</h3>
                    <p className="role">{t.org}</p>
                  </div>
                  <span className="date-label">{t.future ? `${t.year} — UPCOMING` : t.range}</span>
                </div>
                <ul>
                  {t.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap content-section" id="projects">
          <p className="section-label">04 / PROJECTS</p>
          <h2>
            Systems built with <span>intent.</span>
          </h2>
          <p className="section-intro">Projects exploring useful products, clean architecture, and practical engineering.</p>
          <div className="project-grid">
            {list.map((p, i) => (
              <article className="project-card" key={p.slug}>
                <div className="project-topline">
                  <span className="project-index">{String(i + 1).padStart(2, "0")} / PROJECT</span>
                  <ArrowUpRight size={19} />
                </div>
                <h3>{p.title}</h3>
                <p className="project-type">{p.subtitle}</p>
                <p className="project-description">{p.description}</p>
                {p.points && (
                  <ul>
                    {p.points.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                )}
                <div className="tags project-tags">
                  {p.stack.map((x) => (
                    <span className="tag" key={x}>
                      {x}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer">
                      GitHub <ExternalLink size={13} />
                    </a>
                  )}
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer">
                      Live demo <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap content-section architecture-section">
          <p className="section-label">05 / ARCHITECTURE</p>
          <h2>
            SoilHealthAI, <span>under the hood.</span>
          </h2>
          <div className="architecture-card">
            <div className="flow-column">
              <div className="flow-node">User input · Soil values</div>
              <span className="flow-arrow">↓</span>
              <div className="flow-node highlighted">Streamlit interface</div>
              <span className="flow-arrow">↓</span>
              <div className="flow-node">FastAPI prediction endpoint</div>
              <span className="flow-arrow">↓</span>
              <div className="flow-split">
                <div className="flow-node">Input validation</div>
                <div className="flow-node">Random Forest model</div>
              </div>
              <span className="flow-arrow">↓</span>
              <div className="flow-node">Crop prediction + candidates</div>
            </div>
            <div className="supporting">
              <p className="section-label">SUPPORTING COMPONENTS</p>
              <div className="tags">
                {["Python", "Pandas", "Scikit-learn", "Joblib", "Pytest"].map((x) => (
                  <span className="tag" key={x}>
                    {x}
                  </span>
                ))}
              </div>
              <p className="architecture-note">
                Validated input values flow into a trained model, then return a structured prediction to the interface.
              </p>
            </div>
          </div>
        </section>

        <section className="section-wrap content-section" id="stats">
          <p className="section-label">06 / PROBLEM SOLVING</p>
          <h2>
            Practice, <span>tracked live.</span>
          </h2>
          <p className="section-intro">
            {stats ? `Updated ${new Date(stats.fetchedAt).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}` : "Fetching live stats…"}
          </p>
          <div className="skill-grid">
            {[
              {
                name: "LeetCode",
                href: `https://leetcode.com/u/${coding.leetcode}/`,
                big: lc ? `${lc.solved}` : "—",
                label: "problems solved",
                rows: lc ? [`Easy ${lc.easy[0]} / ${lc.easy[1]}`, `Medium ${lc.medium[0]} / ${lc.medium[1]}`, `Hard ${lc.hard[0]} / ${lc.hard[1]}`, `Rank ${lc.ranking.toLocaleString("en-IN")}`] : [],
              },
              {
                name: "CodeChef",
                href: `https://www.codechef.com/users/${coding.codechef}`,
                big: cc ? `${cc.rating}` : "—",
                label: `rating · ${cc ? `${cc.stars}★` : ""}`,
                rows: cc ? [`Highest ${cc.highest ?? "—"}`, `${cc.solved ?? "—"} problems solved`] : [],
              },
              {
                name: "GitHub",
                href: github,
                big: gh ? `${gh.repos}` : "—",
                label: "public repositories",
                rows: gh ? [`${gh.followers} followers`, `On GitHub since ${gh.since}`] : [],
              },
            ].map((c) => (
              <a className="skill-card block" key={c.name} href={c.href} target="_blank" rel="noreferrer">
                <h3>
                  <Trophy size={18} />
                  {c.name} <span className="ml-auto text-[12px] text-[#6f727e]">@{coding.leetcode}</span>
                </h3>
                <p className="text-[44px] font-extrabold leading-none text-[#a9f0d0]">{c.big}</p>
                <p className="mt-1 text-[13px] text-[#a0a1aa]">{c.label}</p>
                <div className="tags mt-4">
                  {(c.rows.length ? c.rows : [stats ? "Unavailable right now" : "Loading…"]).map((r) => (
                    <span className="tag" key={r}>
                      {r}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="section-wrap content-section" id="life">
          <p className="section-label">07 / OFF THE KEYBOARD</p>
          <h2>
            Sometimes cook. <span>Sometimes poet.</span>
          </h2>
          <p className="section-intro">Dishes from my kitchen — tap one to enlarge.</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {cooking.map((c, i) => (
              <button
                key={c.src}
                onClick={() => setPhoto(i)}
                className="group relative aspect-square overflow-hidden rounded-[17px] border border-[#292a2d]"
                aria-label={`Open ${c.caption}`}
              >
                <Image src={c.src} alt={c.caption} fill sizes="25vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </button>
            ))}
          </div>
          <article className="experience-card mt-6">
            <h3 className="flex items-center gap-2">
              <Feather size={18} /> Poetry
            </h3>
            {poems.length ? (
              <div className="mt-4 grid gap-6 md:grid-cols-2">
                {poems.map((p) => (
                  <div key={p.title}>
                    <p className="font-bold text-[#a9f0d0]">{p.title}</p>
                    {p.lines.map((l, k) => (
                      <p key={k} className="text-[15px] leading-relaxed text-[#a0a1aa]">
                        {l || "\u00a0"}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-[#a0a1aa]">Poems coming soon.</p>
            )}
          </article>
        </section>

        <section className="section-wrap content-section" id="learning">
          <p className="section-label">08 / LEARNING</p>
          <h2>
            Education &amp; <span>learning.</span>
          </h2>
          <div className="education-grid">
            <article className="education-card main-education">
              <p className="section-label">EDUCATION</p>
              <h3>{education.college}</h3>
              <p className="role">{education.degree}</p>
              <p className="role">CGPA {education.cgpa}</p>
              <p className="date-label">{education.years}</p>
              <p className="education-detail">{site.location}</p>
            </article>
            <article className="education-card">
              <h3>Data Structures &amp; Algorithms</h3>
              <p className="education-detail">Ongoing practice in C++ on LeetCode &amp; CodeChef</p>
            </article>
            <article className="education-card">
              <h3>AI &amp; Machine Learning</h3>
              <p className="education-detail">Hands-on project-based learning</p>
            </article>
            <article className="education-card">
              <h3>Full-Stack Development</h3>
              <p className="education-detail">React · Node.js · APIs · Databases</p>
            </article>
          </div>
        </section>

        <section className="section-wrap content-section contact-section" id="contact">
          <div className="contact-copy">
            <p className="section-label">09 / CONTACT</p>
            <h2>
              Let&apos;s build something <span>useful.</span>
            </h2>
            <p>I&apos;m open to internships, collaborative projects, and software development opportunities. Send a message and let&apos;s connect.</p>
            <a className="email-link" href={gmail()} target="_blank" rel="noreferrer">
              {site.email} <ArrowUpRight size={15} />
            </a>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <label>
              Name
              <input name="name" placeholder="Your name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" placeholder="you@example.com" required />
            </label>
            <label>
              Subject
              <input name="subject" placeholder="What would you like to discuss?" required />
            </label>
            <label>
              Message
              <textarea name="message" rows={5} placeholder="Tell me a little about it..." required />
            </label>
            <button className="button primary" type="submit">
              Send message <ArrowUpRight size={17} />
            </button>
            {sent && <p className="form-note">Gmail should open with your message drafted. Review it and press Send.</p>}
          </form>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home">
          &lt;anand<span>/</span>&gt;
        </a>
        <span className="copyright">© {new Date().getFullYear()}</span>
        <div className="footer-links">
          <a href={github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          )}
          <a href={gmail()} target="_blank" rel="noreferrer">
            Email
          </a>
          <a href="/">Switch profile</a>
        </div>
      </footer>
      <a className="back-top" href="#home" aria-label="Back to top">
        <ArrowUpRight size={17} />
      </a>

      {photo !== null && (
        <div role="dialog" aria-label="Photo" onClick={() => setPhoto(null)} className="fixed inset-0 z-[85] grid place-items-center bg-black/90 p-4">
          <div className="relative h-[85svh] w-[min(92vw,1000px)]">
            <Image src={cooking[photo].src} alt={cooking[photo].caption} fill sizes="92vw" className="object-contain" />
          </div>
          <p className="absolute bottom-5 text-[12px] text-white/70">
            <ChefHat size={12} className="inline" /> {cooking[photo].caption} · click anywhere to close
          </p>
        </div>
      )}
    </div>
  );
}
