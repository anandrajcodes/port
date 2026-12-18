import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, services, site } from "@/lib/data";
import ProjectCard, { PlaceholderCard } from "@/components/ProjectCard";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import CodingProfiles from "@/components/CodingProfiles";
import CookingGallery from "@/components/CookingGallery";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ service: s.slug }));
}

export function generateMetadata({ params }: { params: { service: string } }): Metadata {
  const s = services.find((x) => x.slug === params.service);
  return s ? { title: `${s.title} — ${site.name}`, description: s.intro } : {};
}

export default function ServicePage({ params }: { params: { service: string } }) {
  const s = services.find((x) => x.slug === params.service);
  if (!s) notFound();
  const list = s.projects.map((k) => projects[k]);
  const i = services.indexOf(s);
  const next = services[(i + 1) % services.length];

  return (
    <>
      {/* colour curtain continuing the door transition */}
      <div aria-hidden className="curtain pointer-events-none fixed inset-0 z-[80]" style={{ background: s.color }} />
      <main id="main" className="page-in px-5 pb-28 pt-28 md:px-16 md:pt-36">
        <header className="max-w-[900px]">
          <p className="mb-5 flex items-center gap-3 text-[13px] text-muted">
            <span className="inline-block h-3 w-3 rounded-t-full" style={{ background: s.color }} />
            Door {String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
          </p>
          <h1 className="text-[clamp(3rem,8vw,6.4rem)] font-semibold leading-[0.95] tracking-tightest">{s.title}</h1>
          <p className="mt-6 max-w-[58ch] text-[17px] leading-relaxed text-muted">{s.intro}</p>
        </header>

        <section aria-label="Projects" className="mt-16 space-y-8">
          {s.slug === "problem-solving" && <CodingProfiles />}
          {s.slug === "cooking-and-poetry" && <CookingGallery />}
          {list.map((p, k) => (
            <ProjectCard key={p.slug} p={p} flip={k % 2 === 1} />
          ))}
          {s.placeholderNote && <PlaceholderCard note={s.placeholderNote} />}
        </section>

        <Reveal className="mt-24 border-t border-line pt-10">
          <a href={`/${next.slug}`} className="group flex items-end justify-between gap-6">
            <div>
              <p className="mono !text-[10px] text-muted">Next door</p>
              <p className="mt-3 text-[clamp(2rem,5vw,3.8rem)] font-semibold tracking-tightest transition-transform duration-700 ease-expo group-hover:translate-x-3">
                {next.title}
              </p>
            </div>
            <span
              className="mb-3 grid h-14 w-14 shrink-0 place-items-center rounded-full text-white transition-transform duration-500 group-hover:-rotate-45"
              style={{ background: next.color }}
            >
              →
            </span>
          </a>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
