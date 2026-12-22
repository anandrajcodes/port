"use client";
import { usePathname } from "next/navigation";
import TopBar from "./TopBar";
import PullCord from "./PullCord";

/** Pages that bring their own navigation (profile picker and the alternate portfolios). */
const STANDALONE = ["/", "/developer", "/newspaper", "/search"];

export default function SiteChrome() {
  if (STANDALONE.includes(usePathname())) return null;
  return (
    <>
      <TopBar />
      <PullCord />
    </>
  );
}
