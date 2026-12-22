import type { Project } from "@/lib/data";
import DeviceMock from "./Mockups";
import Reveal from "./Reveal";

export default function ProjectCard({ p, flip = false }: { p: Project; flip?: boolean }) {
  return (
    <Reveal as="article" className="rounded-[28px] border border-line bg-[var(--paper2)] p-6 md:p-12">
      <div className={`grid items-center gap-10 md:grid-cols-[1fr_1.15fr] ${flip ? "md:[&>*:first-child]:order-2" : ""}`}>
        <div>
          <p className="mono !text-[10px] text-muted">{p.eyebrow}</p>
          <h3 className="mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            {p.title}
          </h3>
          <p className="mt-1 text-[15px] font-medium text-muted">{p.subtitle}</p>
          <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-muted">{p.description}</p>
          {p.points && (
            <ul className="mt-4 space-y-1.5 text-[14px] leading-relaxed text-muted">
              {p.points.map((pt) => (
                <li key={pt} className="flex gap-2">
                  <span className="mt-2 h-px w-3 shrink-0 bg-current" /> {pt}
                </li>
              ))}
            </ul>
          )}
          <ul className="mt-6 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <li key={t} className="rounded-full border border-line px-3 py-1 text-[12px]">
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-5 font-mono text-[11px] leading-relaxed text-muted">{p.stack.join(" · ")}</p>
          {p.live && (
            <a href={p.live} target="_blank" rel="noreferrer" className="btn-primary mt-6">
              Visit live site <span className="arrow">↗</span>
            </a>
          )}
        </div>
        <div className="py-4">
          <DeviceMock project={p} />
        </div>
      </div>
    </Reveal>
  );
}

export function PlaceholderCard({ note }: { note: string }) {
  return (
    <Reveal
      as="article"
      className="grid min-h-[260px] place-items-center rounded-[28px] border-2 border-dashed border-line p-10 text-center"
    >
      <div>
        <p className="mono !text-[10px] text-muted">Placeholder · coming soon</p>
        <p className="mx-auto mt-4 max-w-[42ch] text-[17px] leading-relaxed">{note}</p>
        <p className="mt-3 font-mono text-[11px] text-muted">Edit in lib/data.ts</p>
      </div>
    </Reveal>
  );
}
