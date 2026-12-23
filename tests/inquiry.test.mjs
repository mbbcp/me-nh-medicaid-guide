// Unit-tests functions/api/inquiry.ts with a mocked Resend endpoint. Uses dummy env values only.
import { onRequestPost } from "../functions/api/inquiry.ts";

let failures = 0;
const check = (c, m) => { if (!c) { failures++; console.error("FAIL:", m); } else console.log("ok:", m); };
const sent = [];
let resendStatus = 200;
globalThis.fetch = async (url, init) => { sent.push({ url, init, body: JSON.parse(init.body) }); return new Response(JSON.stringify({ id: "test" }), { status: resendStatus }); };

const env = { RESEND_API_KEY: "test-dummy-key", INQUIRY_TO_EMAIL: "owner@example.com" };
const post = (body, e = env) => onRequestPost({ request: new Request("https://example.com/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }), env: e });
const good = { name: "Jane Doe", email: "jane@example.com", state: "VT", lead_magnet: "vermont-nursing-home-asset-protection-checklist", marital_status: "married", timeline: "now", county: "Chittenden", notes: "Mom admitted Monday.", request_intro: true };

let r = await post(good); let j = await r.json();
check(r.status === 200 && j.ok && j.delivered && sent.length === 1, "valid VT lead-magnet request sends one email");
check(sent[0]?.body.subject.startsWith("[URGENT] [INTRO]") && sent[0]?.body.subject.includes("Vermont") && sent[0]?.body.to[0] === "owner@example.com" && sent[0]?.body.reply_to === "jane@example.com", "subject/recipient/reply-to correct");
check(sent[0]?.body.text.includes("Vermont 2026 Nursing-Home") && sent[0]?.body.text.includes("County: Chittenden") && sent[0]?.body.text.includes("introduction to a licensed professional: Yes"), "email includes lead_magnet, county, intro flag");
check(sent[0]?.init.headers.Authorization === "Bearer test-dummy-key", "uses RESEND_API_KEY from env");
check(sent[0]?.body.from.includes("New England Medicaid Guide"), "default sender uses new brand");

r = await post({ ...good, state: "ME", lead_magnet: "maine-first-72-hours-csra-checklist", request_intro: false }, { RESEND_API_KEY: "k", LEAD_TO_EMAIL: "leads@example.com", FROM_EMAIL: "leads@newenglandmedicaid.com" });
check(r.status === 200 && sent.at(-1).body.to[0] === "leads@example.com" && sent.at(-1).body.from === "New England Medicaid Guide <leads@newenglandmedicaid.com>", "LEAD_TO_EMAIL and FROM_EMAIL fallbacks used");

const before = sent.length;
r = await post({ ...good, company_website: "http://spam.example" });
check(r.status === 200 && sent.length === before, "honeypot submission sends nothing");

r = await post({ ...good, state: "MA" }); check(r.status === 400, "rejects unsupported state");
r = await post({ ...good, email: "" }); check(r.status === 400, "requires email");
r = await post({ ...good, email: "not-an-email" }); check(r.status === 400, "rejects invalid email");
r = await post({ ...good, marital_status: "" }); check(r.status === 400, "requires marital status");
r = await post({ ...good, lead_magnet: "bogus" }); check(r.status === 400, "rejects unknown lead magnet");
r = await post({ ...good, name: "<script>x<\/script>", notes: "<b>hi</b>" });
check(sent.at(-1)?.body.html.includes("&lt;script&gt;") && !sent.at(-1)?.body.html.includes("<b>hi</b>"), "escapes HTML in email");

r = await post({ name: "Legacy", phone: "(207) 555-0100", state: "NH", situation: "single", consent: true }); j = await r.json();
check(r.status === 200 && j.ok, "legacy form payload (situation/consent) still accepted");

r = await post(good, {}); j = await r.json();
check(r.status === 200 && j.ok && j.delivered === false, "missing env: still ok so checklist shows, delivered=false");
resendStatus = 500;
r = await post(good); j = await r.json();
check(r.status === 200 && j.delivered === false, "Resend failure: checklist still delivered on screen");
resendStatus = 200;

const fd = new URLSearchParams({ ...good, request_intro: "yes" });
r = await onRequestPost({ request: new Request("https://example.com/api/inquiry", { method: "POST", body: fd }), env });
check(r.status === 200, "accepts form-encoded submission");

if (failures) { console.error(failures + " failure(s)"); process.exit(1); }
console.log("All inquiry function tests passed.");
