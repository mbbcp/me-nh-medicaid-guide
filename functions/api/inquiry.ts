// Cloudflare Pages Function: POST /api/inquiry
// Receives checklist / inquiry requests from lead forms and emails a formatted lead alert via Resend.
// Required env vars (Cloudflare Pages > Settings > Variables and secrets): RESEND_API_KEY, and INQUIRY_TO_EMAIL (or LEAD_TO_EMAIL)
// Optional sender: INQUIRY_FROM_EMAIL or FROM_EMAIL (must be on a domain verified in Resend; defaults to Resend's test sender)

interface Env {
  RESEND_API_KEY?: string;
  INQUIRY_TO_EMAIL?: string;
  LEAD_TO_EMAIL?: string;
  INQUIRY_FROM_EMAIL?: string;
  FROM_EMAIL?: string;
}

type Ctx = { request: Request; env: Env };

const STATES: Record<string, string> = { ME: "Maine", NH: "New Hampshire", VT: "Vermont" };
const MAGNETS: Record<string, string> = {
  "maine-first-72-hours-csra-checklist": "Maine 2026 First-72-Hours Nursing-Home & CSRA Checklist",
  "new-hampshire-crisis-spend-down-checklist": "New Hampshire 2026 Crisis Spend-Down Checklist",
  "vermont-nursing-home-asset-protection-checklist": "Vermont 2026 Nursing-Home & Asset-Protection Checklist",
  "home-crisis-guide": "Homepage state crisis guide request",
  "contact-request": "Contact page request",
};
const MARITAL: Record<string, string> = {
  married: "Married: one spouse needs nursing home care",
  single: "Single, widowed, or divorced",
  unsure: "Not sure",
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

const truthy = (v: unknown) => v === true || v === "true" || v === "on" || v === "yes";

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
  if (clean(body.company_website, 200)) return json({ ok: true, delivered: false });

  const name = clean(body.name, 120);
  const phone = clean(body.phone, 40);
  const email = clean(body.email, 200).toLowerCase();
  const state = clean(body.state, 20).toUpperCase();
  const magnet = clean(body.lead_magnet, 80);
  // New forms send marital_status; older forms sent situation.
  const marital = clean(body.marital_status, 40) || clean(body.situation, 40);
  const timeline = clean(body.timeline, 40);
  const county = clean(body.county, 60);
  const notes = clean(body.notes, 2000);
  const page = clean(body.page, 200);
  const intro = truthy(body.request_intro) || truthy(body.consent);
  const legacy = body.marital_status === undefined && body.situation !== undefined;

  const errors: string[] = [];
  if (legacy && !name) errors.push("name");
  if (!email && !(legacy && phone)) errors.push("email");
  if (!phone && !email) errors.push("email");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("valid email");
  if (phone && !/^[+()\d\s.\-]{7,40}$/.test(phone)) errors.push("valid phone");
  if (!STATES[state]) errors.push("state (Maine, New Hampshire, or Vermont)");
  if (marital && !MARITAL[marital]) errors.push("marital status");
  if (!marital && !legacy) errors.push("marital status");
  if (timeline && !TIMELINES[timeline]) errors.push("timeline");
  if (magnet && !MAGNETS[magnet]) errors.push("checklist");
  if (errors.length) return json({ ok: false, error: "Please check: " + [...new Set(errors)].join(", ") + "." }, 400);

  const to = env.INQUIRY_TO_EMAIL || env.LEAD_TO_EMAIL || "";
  if (!env.RESEND_API_KEY || !to) {
    // Still let the page show the checklist; the lead could not be delivered.
    return json({ ok: true, delivered: false, state });
  }

  const urgent = marital === "urgent_discharge" || timeline === "now";
  const rows: [string, string][] = [
    ["Name", name || "-"],
    ["Email", email || "-"],
    ["Phone", phone || "-"],
    ["State", STATES[state]],
    ["Checklist requested", magnet ? MAGNETS[magnet] : "-"],
    ["Marital status", marital ? MARITAL[marital] : "-"],
    ["Timeline", timeline ? TIMELINES[timeline] : "-"],
    ["County", county || "-"],
    ["Notes", notes || "-"],
    ["Requested introduction to a licensed professional", intro ? "Yes" : "No (checklist only)"],
    ["Page", page || "-"],
    ["Received", new Date().toISOString()],
  ];
  const subject = (urgent ? "[URGENT] " : "") + (intro ? "[INTRO] " : "[CHECKLIST] ") + "New lead: " + STATES[state] + (name ? " - " + name : email ? " - " + email : "");
  const html =
    "<h2>New New England Medicaid Guide lead</h2><table cellpadding=\"6\" style=\"border-collapse:collapse\">" +
    rows.map(([k, v]) => "<tr><th align=\"left\" style=\"border:1px solid #ddd\">" + escapeHtml(k) + "</th><td style=\"border:1px solid #ddd\">" + escapeHtml(v).replace(/\n/g, "<br>") + "</td></tr>").join("") +
    "</table><p style=\"color:#555;font-size:12px\">Phase 1: route only to vetted, licensed elder-law attorneys or licensed specialists under a flat-fee arrangement, and only if the family requested an introduction. Do not include this person in unrelated marketing.</p>";
  const text = rows.map(([k, v]) => k + ": " + v).join("\n");

  const fromEnv = env.INQUIRY_FROM_EMAIL || env.FROM_EMAIL;
  const payload: Record<string, unknown> = {
    from: fromEnv ? (fromEnv.includes("<") ? fromEnv : "New England Medicaid Guide <" + fromEnv + ">") : "New England Medicaid Guide <beth.t@example.com>",
    to: to.split(",").map((s) => s.trim()).filter(Boolean),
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
      return json({ ok: true, delivered: false, state });
    }
  } catch (e) {
    console.error("Resend request failed", e);
    return json({ ok: true, delivered: false, state });
  }
  return json({ ok: true, delivered: true, state });
}

export async function onRequestGet(): Promise<Response> {
  return json({ ok: false, error: "Method not allowed." }, 405);
}
