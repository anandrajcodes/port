"use client";
import { useEffect, useState } from "react";
import { site } from "@/lib/data";

function fmt(date: boolean) {
  const now = new Date();
  if (date)
    return new Intl.DateTimeFormat("en-GB", { timeZone: site.timezone, day: "numeric", month: "long", year: "numeric" })
      .format(now)
      .replace(/ (\d{4})$/, ", $1");
  return new Intl.DateTimeFormat("en-US", { timeZone: site.timezone, hour: "numeric", minute: "2-digit", hour12: true })
    .format(now)
    .replace(" ", "")
    .toLowerCase();
}

export default function LocalTime({ className, date = false }: { className?: string; date?: boolean }) {
  const [v, setV] = useState("");
  useEffect(() => {
    setV(fmt(date));
    const t = setInterval(() => setV(fmt(date)), 15000);
    return () => clearInterval(t);
  }, [date]);
  return <span className={className}>{v || " "}</span>;
}
