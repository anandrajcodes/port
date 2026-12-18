import { NextResponse } from "next/server";

const esc = (s: unknown) =>
  String(s ?? "")
    .slice(0, 4000)
    .replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field. Pretend nothing happened, but report it as not delivered.
  if (body.company) return NextResponse.json({ error: "Rejected." }, { status: 400 });

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();
  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 6) {
    return NextResponse.json({ error: "Please fill in your name, a valid email and a message." }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    return NextResponse.json({ error: "Contact form is not configured." }, { status: 503 });
  }

  const services = Array.isArray(body.services) ? body.services.join(", ") : "";
  const html = `
    <h2>New portfolio enquiry</h2>
    <p><b>Type:</b> ${esc(body.type)}<br/><b>Services:</b> ${esc(services)}<br/>
    <b>Budget:</b> ${esc(body.budget)}<br/><b>Timeline:</b> ${esc(body.timeline)}</p>
    <p><b>From:</b> ${esc(name)} &lt;${esc(email)}&gt;</p>
    <p style="white-space:pre-wrap">${esc(message)}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `${String(body.type || "Enquiry").slice(0, 60)} — ${name.slice(0, 80)}`,
      html,
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: "The email service rejected the message. Please try again later." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
