import { NextResponse } from "next/server";
import { coding } from "@/lib/data";

// Cached on the server for 10 minutes so the public APIs aren't hammered; clients poll this route.
export const revalidate = 600;
const opts = { next: { revalidate: 600 } } as const;

async function leetcode(u: string) {
  const res = await fetch("https://leetcode.com/graphql", {
    ...opts,
    method: "POST",
    headers: { "Content-Type": "application/json", Referer: "https://leetcode.com" },
    body: JSON.stringify({
      query: `query($u:String!){matchedUser(username:$u){profile{ranking} submitStatsGlobal{acSubmissionNum{difficulty count}}}
        allQuestionsCount{difficulty count} userContestRanking(username:$u){rating attendedContestsCount}}`,
      variables: { u },
    }),
  });
  const d = (await res.json()).data;
  if (!d?.matchedUser) throw new Error("not found");
  const solved = Object.fromEntries(
    d.matchedUser.submitStatsGlobal.acSubmissionNum.map((x: { difficulty: string; count: number }) => [x.difficulty, x.count])
  );
  const total = Object.fromEntries(
    d.allQuestionsCount.map((x: { difficulty: string; count: number }) => [x.difficulty, x.count])
  );
  return {
    solved: solved.All,
    easy: [solved.Easy, total.Easy],
    medium: [solved.Medium, total.Medium],
    hard: [solved.Hard, total.Hard],
    ranking: d.matchedUser.profile.ranking,
    contestRating: d.userContestRanking ? Math.round(d.userContestRanking.rating) : null,
  };
}

async function github(u: string) {
  const res = await fetch(`https://api.github.com/users/${u}`, {
    ...opts,
    headers: { Accept: "application/vnd.github+json", "User-Agent": "portfolio" },
  });
  if (!res.ok) throw new Error(String(res.status));
  const d = await res.json();
  return { repos: d.public_repos, followers: d.followers, following: d.following, since: d.created_at?.slice(0, 4) };
}

async function codechef(u: string) {
  const res = await fetch(`https://www.codechef.com/users/${u}`, { ...opts, headers: { "User-Agent": "Mozilla/5.0" } });
  const html = await res.text();
  const num = (re: RegExp) => {
    const m = html.match(re);
    return m ? Number(m[1]) : null;
  };
  const rating = num(/class="rating-number">\s*(\d+)/);
  if (rating === null) throw new Error("parse");
  const stars = (html.match(/class="rating-star">([\s\S]*?)<\/div>/)?.[1].match(/&#9733;|★/g) || []).length;
  return {
    rating,
    highest: num(/Highest Rating (\d+)/),
    stars,
    solved: num(/Total Problems Solved:\s*(\d+)/),
  };
}

const settle = async <T,>(p: Promise<T>) => {
  try {
    return { ok: true as const, data: await p };
  } catch {
    return { ok: false as const };
  }
};

export async function GET() {
  const [lc, gh, cc] = await Promise.all([
    settle(leetcode(coding.leetcode)),
    settle(github(coding.github)),
    settle(codechef(coding.codechef)),
  ]);
  return NextResponse.json({ leetcode: lc, github: gh, codechef: cc, fetchedAt: new Date().toISOString() });
}
