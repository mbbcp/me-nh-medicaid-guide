// Cloudflare Pages Function: POST /api/inquiry
// Receives family inquiries from the contact form and emails a formatted lead alert via Resend.
// Required env vars (Cloudflare Pages > Settings > Variables and secrets): RESEND_API_KEY, INQUIRY_TO_EMAIL
// Optional: INQUIRY_FROM_EMAIL (must be on a domain verified in Resend; defaults to Resend's test sender)

interface Env {
  RESEND_API_KEY?: string;
  INQUIRY_TO_EMAIL?: string;
  INQUIRY_FROM_EMAIL?: string;
}

type Ctx = { request: Request; env: Env };

const STATES: Record<string, string> = { ME: "Maine", NH: "New Hampshire" };
const SITUATIONS: Record<string, string> = {
  married: "Married: one spouse needs nursing home care",
  single: "Single, widowed, or divorced applicant",
  urgent_discharge: "Urgent: hospital discharge to a nursing home is happening now",
};
const TIMELINES: Record<string, string> = {
  now: "Already in a facility or discharging now",
  "30days": "Within the next 30 days",
  planning: "Planning ahead",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max) : "";

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

async function readBody(request: Request): Promise<Record<string, unknown>> {
  const type = request.headers.get("content-type") || "";
  if (type.includes("application/json")) return (await request.json()) as Record<string, unknown>;
  const fd = await request.formData();
  const out: Record<string, unknown> = {};
  fd.forEach((v, k) => { out[k] = typeof v === "string" ? v : ""; });
  if (fd.get("consent") !== null) out.consent = true;
  return out;
}

export async function onRequestPost({ request, env }: Ctx): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    body = await readBody(request);
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  // Honeypot: bots fill the hidden field. Pretend success and send nothing.
  if (clean(body.company_website, 200)) return json({ ok: true });

  const name = clean(body.name, 120);
  const phone = clean(body.phone, 40);
  const email = clean(body.email, 200).toLowerCase();
  const state = clean(body.state, 10).toUpperCase();
  const situation = clean(body.situation, 40);
  const timeline = clean(body.timeline, 40);
  const notes = clean(body.notes, 2000);
  const consent = body.consent === true || body.consent === "true" || body.consent === "on";

  const errors: string[] = [];
  if (!name) errors.push("name");
  if (!phone && !email) errors.push("phone or email");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("valid email");
  if (phone && !/^[+()\d\s.\-]{7,40}$/.test(phone)) errors.push("valid phone");
  if (!STATES[state]) errors.push("state (Maine or New Hampshire)");
  if (!SITUATIONS[situation]) errors.push("situation");
  if (timeline && !TIMELINES[timeline]) errors.push("timeline");
  if (!consent) errors.push("consent");
  if (errors.length) return json({ ok: false, error: "Please check: " + errors.join(", ") + "." }, 400);

  if (!env.RESEND_API_KEY || !env.INQUIRY_TO_EMAIL) {
    return json({ ok: false, error: "The inquiry form is not configured yet. Please try again later." }, 503);
  }

  const urgent = situation === "urgent_discharge" || timeline === "now";
  const rows: [string, string][] = [
    ["Name", name],
    ["Phone", phone || "-"],
    ["Email", email || "-"],
    ["State", STATES[state]],
    ["Situation", SITUATIONS[situation]],
    ["Timeline", timeline ? TIMELINES[timeline] : "-"],
    ["Notes", notes || "-"],
    ["Consent to share with a professional", "Yes"],
    ["Received", new Date().toISOString()],
  ];
  const subject = (urgent ? "[URGENT] " : "") + "New inquiry: " + STATES[state] + " - " + name;
  const html =
    "<h2>New Northern New England Medicaid Guide inquiry</h2><table cellpadding=\"6\" style=\"border-collapse:collapse\">" +
    rows.map(([k, v]) => "<tr><th align=\"left\" style=\"border:1px solid #ddd\">" + escapeHtml(k) + "</th><td style=\"border:1px solid #ddd\">" + escapeHtml(v).replace(/\n/g, "<br>") + "</td></tr>").join("") +
    "</table><p style=\"color:#555;font-size:12px\">Phase 1: route only to vetted, licensed elder-law attorneys or licensed specialists under a flat-fee arrangement. Do not include this person in unrelated marketing.</p>";
  const text = rows.map(([k, v]) => k + ": " + v).join("\n");

  const payload: Record<string, unknown> = {
    from: env.INQUIRY_FROM_EMAIL || "Northern New England Medicaid Guide <beth.t@example.com>",
    to: env.INQUIRY_TO_EMAIL.split(",").map((s) => s.trim()).filter(Boolean),
    subject,
    html,
    text,
  };
  if (email) payload.reply_to = email;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + env.RESEND_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      return json({ ok: false, error: "Sorry, we could not send your request right now. Please try again later." }, 502);
    }
  } catch (e) {
    console.error("Resend request failed", e);
    return json({ ok: false, error: "Sorry, we could not send your request right now. Please try again later." }, 502);
  }
  return json({ ok: true });
}

export async function onRequestGet(): Promise<Response> {
  return json({ ok: false, error: "Method not allowed." }, 405);
}
