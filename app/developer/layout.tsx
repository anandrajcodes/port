import { DM_Mono, Manrope } from "next/font/google";

// Fonts for Design 2, loaded on the server and exposed as CSS variables.
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--d2-sans" });
const dmMono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--d2-mono" });

export default function DeveloperLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${manrope.variable} ${dmMono.variable}`}>{children}</div>;
}
