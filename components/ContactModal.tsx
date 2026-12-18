"use client";
import { useEffect, useState } from "react";
import { site } from "@/lib/data";
import { useUI } from "./UIProvider";

const TYPES = ["Internship", "Freelance project", "Collaboration", "Just saying hi"];
const SERVICES = ["Web development", "App development", "AI / ML", "UI/UX design", "Something else"];
const BUDGETS = ["Unpaid / academic", "Under ₹10k", "₹10k – ₹50k", "₹50k+", "Not sure yet"];
const TIMELINES = ["ASAP", "Within a month", "1 – 3 months", "Flexible"];

type Form = {
  type: string;
  services: string[];
  budget: string;
  timeline: string;
  name: string;
  email: string;
  message: string;
  company: string; // honeypot
};
const empty: Form = { type: "", services: [], budget: "", timeline: "", name: "", email: "", message: "", company: "" };

function Chip({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`rounded-full border px-5 py-3 text-[15px] transition-all duration-300 ${
        on ? "border-[#ece7e2] bg-[#ece7e2] text-[#1a1818]" : "border-white/15 hover:border-white/50"
      }`}
    >
      {children}
    </button>
  );
}

export default function ContactModal({ open }: { open: boolean }) {
  const { close } = useUI();
  const [step, setStep] = useState(0);
  const [f, setF] = useState<Form>(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "unconfigured">("idle");
  const [err, setErr] = useState("");

  useEffect(() => {
    if (!open && status === "sent") {
      setTimeout(() => {
        setF(empty);
        setStep(0);
        setStatus("idle");
      }, 600);
    }
  }, [open, status]);

  const steps = [
    { q: "What are you reaching out about?", valid: !!f.type },
    { q: "What do you need help with?", valid: f.services.length > 0 },
    { q: "Is there a budget?", valid: !!f.budget },
    { q: "What's the timeline?", valid: !!f.timeline },
    {
      q: "How can I reach you?",
      valid: f.name.trim().length > 1 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email) && f.message.trim().length > 5,
    },
  ];
  const last = step === steps.length - 1;

  const submit = async () => {
    setStatus("sending");
    setErr("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(f),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) setStatus("sent");
      else if (res.status === 503) setStatus("unconfigured");
      else {
        setErr(data.error || "Something went wrong.");
        setStatus("error");
      }
    } catch {
      setErr("Network error — please try again.");
      setStatus("error");
    }
  };

  const mailto = () => {
    const body = `Type: ${f.type}\nServices: ${f.services.join(", ")}\nBudget: ${f.budget}\nTimeline: ${f.timeline}\n\n${f.message}\n\n— ${f.name} (${f.email})`;
    return `mailto:${site.email}?subject=${encodeURIComponent(`${f.type} enquiry from ${f.name}`)}&body=${encodeURIComponent(body)}`;
  };

  const toggleService = (s: string) =>
    setF((v) => ({ ...v, services: v.services.includes(s) ? v.services.filter((x) => x !== s) : [...v.services, s] }));

  const input =
    "w-full border-b border-white/20 bg-transparent py-3 text-[18px] outline-none placeholder:text-white/30 focus:border-white";

  return (
    <div
      aria-hidden={!open}
      role="dialog"
      aria-label="Contact form"
      className={`fixed inset-0 z-[75] bg-[#1a1818] text-[#ece7e2] transition-[clip-path] duration-[900ms] ease-expo ${
        open ? "[clip-path:inset(0_0_0_0_round_0px)]" : "pointer-events-none [clip-path:inset(100%_0_0_0_round_32px)]"
      }`}
    >
      <div className="flex h-full flex-col overflow-y-auto px-5 py-5 md:px-16 md:py-8" data-lenis-prevent>
        <div className="flex items-center justify-between">
          <span className="mono !text-[10px] text-white/50">
            {status === "sent" ? "Sent" : `Step ${String(step + 1).padStart(2, "0")} / ${String(steps.length).padStart(2, "0")}`}
          </span>
          <button
            onClick={close}
            className="mono rounded-full border border-white/20 px-4 py-2 !text-[10px] hover:bg-white hover:text-black"
          >
            ✕ Close
          </button>
        </div>
        <div className="mt-4 h-px bg-white/10">
          <div
            className="h-px bg-white transition-all duration-700 ease-expo"
            style={{ width: `${status === "sent" ? 100 : ((step + 1) / steps.length) * 100}%` }}
          />
        </div>

        <div className="mx-auto flex w-full max-w-[880px] flex-1 flex-col justify-center py-10">
          {status === "sent" ? (
            <div className="page-in">
              <p className="text-[clamp(2.4rem,6vw,4.4rem)] font-semibold leading-none tracking-tightest">Message sent.</p>
              <p className="mt-6 max-w-[48ch] text-[17px] text-white/60">
                Thanks, {f.name.split(" ")[0]}. Your message was delivered — I&apos;ll reply to {f.email}.
              </p>
              <button onClick={close} className="btn-primary mt-10 !bg-[#ece7e2] !text-[#1a1818]">
                Back to the site <span className="arrow !bg-[#1a1818] !text-[#ece7e2]">→</span>
              </button>
            </div>
          ) : (
            <div key={step} className="page-in">
              <h2 className="text-[clamp(2rem,5vw,3.6rem)] font-semibold leading-[1.05] tracking-tightest">{steps[step].q}</h2>
              <div className="mt-10">
                {step === 0 && (
                  <div className="flex flex-wrap gap-3">
                    {TYPES.map((t) => (
                      <Chip key={t} on={f.type === t} onClick={() => setF({ ...f, type: t })}>
                        {t}
                      </Chip>
                    ))}
                  </div>
                )}
                {step === 1 && (
                  <>
                    <p className="mb-4 text-[13px] text-white/50">Pick as many as you like.</p>
                    <div className="flex flex-wrap gap-3">
                      {SERVICES.map((s) => (
                        <Chip key={s} on={f.services.includes(s)} onClick={() => toggleService(s)}>
                          {s}
                        </Chip>
                      ))}
                    </div>
                  </>
                )}
                {step === 2 && (
                  <div className="flex flex-wrap gap-3">
                    {BUDGETS.map((b) => (
                      <Chip key={b} on={f.budget === b} onClick={() => setF({ ...f, budget: b })}>
                        {b}
                      </Chip>
                    ))}
                  </div>
                )}
                {step === 3 && (
                  <div className="flex flex-wrap gap-3">
                    {TIMELINES.map((t) => (
                      <Chip key={t} on={f.timeline === t} onClick={() => setF({ ...f, timeline: t })}>
                        {t}
                      </Chip>
                    ))}
                  </div>
                )}
                {step === 4 && (
                  <div className="grid gap-6 md:grid-cols-2">
                    <input className={input} placeholder="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" />
                    <input className={input} placeholder="Email address" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email" />
                    <textarea className={`${input} md:col-span-2 min-h-[110px] resize-none`} placeholder="Tell me a little about it…" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
                    <input tabIndex={-1} autoComplete="off" className="hidden" value={f.company} onChange={(e) => setF({ ...f, company: e.target.value })} aria-hidden />
                  </div>
                )}
              </div>

              {status === "error" && <p className="mt-6 text-[14px] text-red-300">{err}</p>}
              {status === "unconfigured" && (
                <div className="mt-6 rounded-2xl border border-amber-300/30 bg-amber-300/5 p-4 text-[14px] text-amber-100/90">
                  Your message was <b>not sent</b>: the contact form isn&apos;t connected to an email service yet.
                  {site.email ? (
                    <>
                      {" "}
                      <a className="underline" href={mailto()}>
                        Send it by email instead
                      </a>{" "}
                      — your answers are pre-filled.
                    </>
                  ) : (
                    " (Site owner: set RESEND_API_KEY and CONTACT_TO_EMAIL, and add your email in lib/data.ts.)"
                  )}
                </div>
              )}

              <div className="mt-12 flex items-center gap-3">
                {step > 0 && (
                  <button onClick={() => setStep(step - 1)} className="btn-ghost !border-white/20 hover:!bg-white hover:!text-black">
                    ← Back
                  </button>
                )}
                <button
                  disabled={!steps[step].valid || status === "sending"}
                  onClick={() => (last ? submit() : setStep(step + 1))}
                  className="btn-primary !bg-[#ece7e2] !text-[#1a1818] disabled:opacity-30"
                >
                  {last ? (status === "sending" ? "Sending…" : "Send message") : "Continue"}
                  <span className="arrow !bg-[#1a1818] !text-[#ece7e2]">→</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
