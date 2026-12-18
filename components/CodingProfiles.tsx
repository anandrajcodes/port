"use client";
import { useEffect, useState } from "react";
import { coding } from "@/lib/data";
import Reveal from "./Reveal";

type R<T> = { ok: true; data: T } | { ok: false };
type Data = {
  leetcode: R<{ solved: number; easy: number[]; medium: number[]; hard: number[]; ranking: number; contestRating: number | null }>;
  github: R<{ repos: number; followers: number; following: number; since: string }>;
  codechef: R<{ rating: number; highest: number | null; stars: number; solved: number | null }>;
  fetchedAt: string;
};

const fmt = (n: number | null | undefined) => (n == null ? "—" : n.toLocaleString("en-IN"));

function Card({ name, href, color, children }: { name: string; href: string; color: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col rounded-[28px] border border-line bg-[var(--paper2)] p-7 transition-transform duration-500 ease-expo hover:-translate-y-1"
    >
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-[15px] font-semibold">
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: color }} /> {name}
        </span>
        <span className="grid h-8 w-8 place-items-center rounded-full border border-line transition-transform duration-500 group-hover:-rotate-45">→</span>
      </div>
      <p className="mt-1 font-mono text-[11px] text-muted">@{coding.leetcode}</p>
      <div className="mt-6 flex-1">{children}</div>
    </a>
  );
}

const Big = ({ v, label }: { v: string; label: string }) => (
  <div>
    <p className="text-[clamp(2.4rem,5vw,3.4rem)] font-semibold leading-none tracking-tightest tabular-nums">{v}</p>
    <p className="mono mt-2 !text-[10px] text-muted">{label}</p>
  </div>
);
const Row = ({ k, v }: { k: string; v: string }) => (
  <div className="flex justify-between border-t border-line py-2 text-[14px]">
    <span className="text-muted">{k}</span>
    <span className="font-medium tabular-nums">{v}</span>
  </div>
);
const Unavailable = () => <p className="text-[14px] text-muted">Couldn&apos;t load live stats right now — open the profile.</p>;

export default function CodingProfiles() {
  const [d, setD] = useState<Data | null>(null);

  useEffect(() => {
    let alive = true;
    const load = () =>
      fetch("/api/profiles")
        .then((r) => r.json())
        .then((j) => alive && setD(j))
        .catch(() => {});
    load();
    const t = setInterval(load, 5 * 60 * 1000);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, []);

  const lc = d?.leetcode;
  const gh = d?.github;
  const cc = d?.codechef;
  const bar = (label: string, [s, t]: number[], color: string) => (
    <div key={label} className="mt-3">
      <div className="flex justify-between text-[12px]">
        <span style={{ color }}>{label}</span>
        <span className="tabular-nums text-muted">
          {s} / {t}
        </span>
      </div>
      <div className="mt-1 h-1.5 rounded-full bg-[var(--line)]">
        <div className="h-1.5 rounded-full transition-all duration-1000 ease-expo" style={{ width: `${Math.max(2, (s / t) * 100)}%`, background: color }} />
      </div>
    </div>
  );

  return (
    <Reveal>
      <div className="mb-5 flex items-center justify-between">
        <p className="mono !text-[10px] text-muted">Coding profiles · live</p>
        <p className="flex items-center gap-2 font-mono text-[10px] text-muted">
          <span className={`h-1.5 w-1.5 rounded-full ${d ? "bg-emerald-500" : "animate-pulse bg-amber-400"}`} />
          {d ? `Updated ${new Date(d.fetchedAt).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}` : "Loading…"}
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        <Card name="LeetCode" href={`https://leetcode.com/u/${coding.leetcode}/`} color="#ffa116">
          {!d ? null : lc?.ok ? (
            <>
              <Big v={fmt(lc.data.solved)} label="Problems solved" />
              {bar("Easy", lc.data.easy, "#00b8a3")}
              {bar("Medium", lc.data.medium, "#ffb800")}
              {bar("Hard", lc.data.hard, "#ef4743")}
              <div className="mt-4">
                <Row k="Global ranking" v={fmt(lc.data.ranking)} />
                {lc.data.contestRating && <Row k="Contest rating" v={fmt(lc.data.contestRating)} />}
              </div>
            </>
          ) : (
            <Unavailable />
          )}
        </Card>
        <Card name="CodeChef" href={`https://www.codechef.com/users/${coding.codechef}`} color="#5b4638">
          {!d ? null : cc?.ok ? (
            <>
              <Big v={fmt(cc.data.rating)} label={`Rating · ${cc.data.stars}★`} />
              <div className="mt-6">
                <Row k="Highest rating" v={fmt(cc.data.highest)} />
                <Row k="Problems solved" v={fmt(cc.data.solved)} />
              </div>
            </>
          ) : (
            <Unavailable />
          )}
        </Card>
        <Card name="GitHub" href={`https://github.com/${coding.github}`} color="#1a1818">
          {!d ? null : gh?.ok ? (
            <>
              <Big v={fmt(gh.data.repos)} label="Public repositories" />
              <div className="mt-6">
                <Row k="Followers" v={fmt(gh.data.followers)} />
                <Row k="Following" v={fmt(gh.data.following)} />
                <Row k="On GitHub since" v={gh.data.since} />
              </div>
            </>
          ) : (
            <Unavailable />
          )}
        </Card>
      </div>
    </Reveal>
  );
}
