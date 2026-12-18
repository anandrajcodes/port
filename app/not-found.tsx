import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-[100svh] place-items-center px-5 text-center">
      <div>
        <p className="mono !text-[10px] text-muted">404 · wrong door</p>
        <h1 className="mt-4 text-[clamp(2.6rem,7vw,5rem)] font-semibold tracking-tightest">Nothing behind this one.</h1>
        <Link href="/" className="btn-primary mt-10">
          Back home <span className="arrow">→</span>
        </Link>
      </div>
    </main>
  );
}
