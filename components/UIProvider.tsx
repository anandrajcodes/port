"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import MenuOverlay from "./MenuOverlay";
import ContactModal from "./ContactModal";
import AbilityCardModal from "./AbilityCardModal";

type Panel = null | "menu" | "contact" | "card";
type Ctx = { open: (p: Exclude<Panel, null>) => void; close: () => void; panel: Panel };

const UICtx = createContext<Ctx>({ open: () => {}, close: () => {}, panel: null });
export const useUI = () => useContext(UICtx);

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [panel, setPanel] = useState<Panel>(null);
  const open = useCallback((p: Exclude<Panel, null>) => setPanel(p), []);
  const close = useCallback(() => setPanel(null), []);

  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    if (panel) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanel(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [panel]);

  return (
    <UICtx.Provider value={{ open, close, panel }}>
      {children}
      <MenuOverlay open={panel === "menu"} />
      <ContactModal open={panel === "contact"} />
      <AbilityCardModal open={panel === "card"} />
    </UICtx.Provider>
  );
}
