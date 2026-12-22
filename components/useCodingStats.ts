"use client";
import { useEffect, useState } from "react";

type R<T> = { ok: true; data: T } | { ok: false };
export type CodingStats = {
  leetcode: R<{ solved: number; easy: number[]; medium: number[]; hard: number[]; ranking: number; contestRating: number | null }>;
  github: R<{ repos: number; followers: number; following: number; since: string }>;
  codechef: R<{ rating: number; highest: number | null; stars: number; solved: number | null }>;
  fetchedAt: string;
};

/** Live LeetCode / CodeChef / GitHub stats from /api/profiles, refreshed every 5 minutes. */
export function useCodingStats() {
  const [d, setD] = useState<CodingStats | null>(null);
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
  return d;
}
