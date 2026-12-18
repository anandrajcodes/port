import type { MockKind, Project } from "@/lib/data";

/* Illustrated screens drawn in code — editable placeholders standing in for real screenshots. */
function Screen({ kind }: { kind: MockKind }) {
  switch (kind) {
    case "verifai":
      return (
        <div className="grid h-full grid-cols-2 gap-2 bg-[#0f1115] p-3 text-[7px] text-white/80">
          <div className="relative rounded-md bg-[#1b1f27] p-2">
            <div className="mx-auto mt-1 h-[78%] w-[62%] rounded bg-gradient-to-b from-[#f3e9d6] to-[#d8c7a6] p-1.5 text-[5px] leading-tight text-[#4a3b22]">
              <b className="block text-[7px]">ORGANIC OATS</b>
              Net wt 500g
              <br />
              Batch: A2391
              <br />
              Best before 08/27
              <br />
              Ingredients: whole oats
            </div>
            <div className="absolute inset-x-2 top-[40%] h-px animate-[scan_2.4s_ease-in-out_infinite] bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            <p className="mt-1 text-center text-white/50">Scanning label…</p>
          </div>
          <div className="space-y-1 rounded-md bg-[#1b1f27] p-2">
            <p className="text-[8px] font-semibold text-white">Extracted</p>
            {[
              ["Product", "Organic Oats"],
              ["Net weight", "500 g"],
              ["Batch", "A2391"],
              ["Best before", "08/2027"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between rounded bg-white/5 px-1.5 py-1">
                <span className="text-white/50">{k}</span>
                <span>{v}</span>
              </div>
            ))}
            <div className="mt-1 rounded bg-emerald-500/15 px-1.5 py-1 text-emerald-300">Match found in records</div>
            <p className="pt-1 text-[5px] text-white/30">Illustrative data</p>
          </div>
        </div>
      );
    case "soil":
      return (
        <div className="flex h-full gap-2 bg-[#f6f5f0] p-3 text-[7px] text-[#26301f]">
          <div className="w-1/2 space-y-1 rounded-md bg-white p-2 shadow-sm">
            <p className="text-[8px] font-semibold">Soil readings</p>
            {["N", "P", "K", "Temperature", "Humidity", "pH", "Rainfall"].map((f, i) => (
              <div key={f}>
                <div className="flex justify-between text-[6px] text-black/50">
                  <span>{f}</span>
                </div>
                <div className="h-1 rounded bg-black/10">
                  <div className="h-1 rounded bg-[#6d8a6c]" style={{ width: `${30 + ((i * 37) % 60)}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="flex w-1/2 flex-col justify-between rounded-md bg-[#2f3d2b] p-2 text-white">
            <p className="text-white/60">Recommended crop</p>
            <p className="text-[16px] font-semibold leading-none">🌾 Crop</p>
            <p className="text-[6px] text-white/50">Random Forest · 22 classes</p>
            <p className="text-[5px] text-white/30">Illustrative output</p>
          </div>
        </div>
      );
    case "resume":
      return (
        <div className="flex h-full bg-[#fafafa] text-[7px] text-[#222]">
          <div className="w-[26%] space-y-1.5 bg-[#111] p-2 text-white/70">
            <p className="text-[8px] font-bold text-white">OnlyResume</p>
            <p>Dashboard</p>
            <p className="text-white">My resumes</p>
            <p>Share</p>
            <p>Settings</p>
          </div>
          <div className="flex-1 p-3">
            <div className="flex items-center justify-between">
              <p className="text-[9px] font-semibold">My resumes</p>
              <span className="rounded bg-[#111] px-1.5 py-0.5 text-white">+ Upload</span>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded border bg-white p-1.5 shadow-sm">
                  <div className="mb-1 h-1.5 w-2/3 rounded bg-black/70" />
                  {[0, 1, 2, 3, 4].map((k) => (
                    <div key={k} className="mb-0.5 h-0.5 rounded bg-black/15" />
                  ))}
                  <p className="mt-1 text-[5px] text-black/40">resume_v{i + 1}.pdf</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    case "attendance":
      return (
        <div className="relative h-full bg-[radial-gradient(circle_at_50%_40%,#3a3632,#141210)] p-3 text-[7px] text-white">
          <div className="absolute left-3 top-3 rounded bg-red-500/80 px-1.5 py-0.5 text-[6px]">● LIVE</div>
          {[
            [18, 30],
            [44, 24],
            [70, 34],
          ].map(([l, t], i) => (
            <div key={i} className="absolute" style={{ left: `${l}%`, top: `${t}%` }}>
              <div className="h-12 w-10 rounded-[45%] bg-gradient-to-b from-[#8e857c] to-[#5c554f]" />
              <div className="absolute -inset-1.5 border border-emerald-400" />
              <span className="absolute -bottom-4 left-0 whitespace-nowrap bg-emerald-500 px-1 text-[5px]">
                Student {i + 1} ✓
              </span>
            </div>
          ))}
          <div className="absolute inset-x-3 bottom-3 flex justify-between rounded bg-black/50 px-2 py-1">
            <span>Present: 3</span>
            <span className="text-white/50">face_recognition · OpenCV</span>
          </div>
        </div>
      );
    case "telegram":
      return (
        <div className="flex h-full flex-col bg-[#dfe8ef] text-[8px]">
          <div className="bg-[#517da2] px-2 py-1.5 text-white">
            <b>PNRDailyBot</b>
            <p className="text-[6px] text-white/70">bot</p>
          </div>
          <div className="flex-1 space-y-1.5 p-2">
            <p className="ml-auto w-fit rounded-lg bg-[#effdde] px-2 py-1">/pnr 1234567890</p>
            <p className="w-[80%] rounded-lg bg-white px-2 py-1">
              Fetching status for your PNR…
              <br />
              <span className="text-black/40">Sample reply — illustrative</span>
            </p>
            <p className="ml-auto w-fit rounded-lg bg-[#effdde] px-2 py-1">/daily on</p>
            <p className="w-[80%] rounded-lg bg-white px-2 py-1">Daily updates enabled ✓</p>
          </div>
        </div>
      );
    case "athletica":
      return (
        <div className="relative h-full overflow-hidden bg-[#0d0d0d] p-3 text-white">
          <div className="flex justify-between text-[6px] text-white/60">
            <b className="text-white">ATHLETICA</b>
            <span>Sports · Events · Teams</span>
          </div>
          <p className="mt-4 text-[20px] font-black italic leading-[0.9]">
            PLAY
            <br />
            HARDER
          </p>
          <div className="absolute -right-6 bottom-0 h-28 w-28 rounded-full bg-gradient-to-br from-orange-400 to-red-600 opacity-80" />
          <p className="absolute bottom-2 left-3 text-[5px] text-white/40">Placeholder — add screenshot</p>
        </div>
      );
    case "pdf":
      return (
        <div className="relative h-full overflow-hidden bg-[#2b2b2b] p-3">
          <div className="mx-auto h-[140%] w-[70%] animate-[pdfScroll_6s_linear_infinite] space-y-1.5 bg-white p-2.5">
            <div className="h-2 w-1/2 rounded bg-black/80" />
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={i} className="h-1 rounded bg-black/15" style={{ width: `${60 + ((i * 23) % 40)}%` }} />
            ))}
          </div>
          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-md bg-black/70 px-2 py-1 text-[6px] text-white">
            <span>❚❚ Pause</span>
            <span>Pages 3–7 · loop</span>
            <span>Speed ▮▮▮▯</span>
          </div>
        </div>
      );
    default:
      return (
        <div className="grid h-full place-items-center bg-[repeating-linear-gradient(45deg,#ece8e3_0_10px,#e3ded8_10px_20px)] text-center text-[9px] text-[#6d6762]">
          <div>
            <p className="font-mono uppercase tracking-[0.2em]">Placeholder</p>
            <p className="mt-1">Add your work here</p>
          </div>
        </div>
      );
  }
}

export default function DeviceMock({ project }: { project: Pick<Project, "mock" | "device"> }) {
  if (project.device === "phone")
    return (
      <div className="mx-auto w-[46%] min-w-[150px] max-w-[220px] rounded-[28px] bg-[#111] p-2 shadow-[0_40px_70px_-30px_rgba(0,0,0,.6)]">
        <div className="relative aspect-[9/18] overflow-hidden rounded-[22px]">
          <div className="absolute left-1/2 top-1.5 z-10 h-3 w-14 -translate-x-1/2 rounded-full bg-black" />
          <Screen kind={project.mock} />
        </div>
      </div>
    );
  if (project.device === "laptop")
    return (
      <div className="mx-auto w-full max-w-[460px]">
        <div className="rounded-t-[14px] bg-[#1c1c1e] p-2.5 shadow-[0_40px_70px_-30px_rgba(0,0,0,.6)]">
          <div className="aspect-[16/10] overflow-hidden rounded-[4px]">
            <Screen kind={project.mock} />
          </div>
        </div>
        <div className="mx-[-6%] h-3 rounded-b-[12px] bg-gradient-to-b from-[#d6d3cf] to-[#9f9b96]" />
      </div>
    );
  return (
    <div className="mx-auto w-full max-w-[460px]">
      <div className="rounded-[16px] bg-[#1a1a1a] p-2.5 shadow-[0_40px_70px_-30px_rgba(0,0,0,.6)]">
        <div className="aspect-[16/10] overflow-hidden rounded-[6px]">
          <Screen kind={project.mock} />
        </div>
      </div>
      <div className="mx-auto h-14 w-12 bg-gradient-to-b from-[#c9c6c2] to-[#e9e6e2]" />
      <div className="mx-auto h-2 w-36 rounded-full bg-gradient-to-b from-[#e9e6e2] to-[#b5b1ad]" />

    </div>
  );
}
