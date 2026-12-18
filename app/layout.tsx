import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import "./globals.css";
import { UIProvider } from "@/components/UIProvider";
import SmoothScroll from "@/components/SmoothScroll";
import TopBar from "@/components/TopBar";
import PullCord from "@/components/PullCord";

const onest = Onest({ subsets: ["latin"], variable: "--font-onest", display: "swap" });

export const metadata: Metadata = {
  title: "Anand Raj — Full-stack Developer & AI/ML Enthusiast",
  description:
    "Portfolio of Anand Raj, Information Science engineering student at DSCE, Bengaluru — full-stack development, AI/ML and computer vision projects.",
};

export const viewport: Viewport = { themeColor: "#e8e4e0" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={onest.variable} suppressHydrationWarning>
      <body className="grain font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] pill">
          Skip to content
        </a>
        <UIProvider>
          <SmoothScroll />
          <TopBar />
          <PullCord />
          {children}
        </UIProvider>
      </body>
    </html>
  );
}
