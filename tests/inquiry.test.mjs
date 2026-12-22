// Unit-tests functions/api/inquiry.ts with a mocked Resend endpoint. Uses dummy env values only.
import { onRequestPost } from "../functions/api/inquiry.ts";

let failures = 0;
const check = (c, m) => { if (!c) { failures++; console.error("FAIL:", m); } else console.log("ok:", m); };
const sent = [];
globalThis.fetch = async (url, init) => { sent.push({ url, init, body: JSON.parse(init.body) }); return new Response(JSON.stringify({ id: "test" }), { status: 200 }); };

const env = { RESEND_API_KEY: "test-dummy-key", INQUIRY_TO_EMAIL: "owner@example.com" };
const post = (body, e = env) => onRequestPost({ request: new Request("https://example.com/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }), env: e });
const good = { name: "Jane Doe", phone: "(207) 555-0100", email: "jane@example.com", state: "ME", situation: "urgent_discharge", timeline: "now", notes: "Mom is being discharged Friday.", consent: true };

let r = await post(good); let j = await r.json();
check(r.status === 200 && j.ok && sent.length === 1, "valid inquiry sends one email");
check(sent[0]?.body.subject.startsWith("[URGENT]") && sent[0]?.body.to[0] === "owner@example.com" && sent[0]?.body.reply_to === "jane@example.com", "email subject/recipient/reply-to correct");
check(sent[0]?.init.headers.Authorization === "Bearer test-dummy-key", "uses RESEND_API_KEY from env");

r = await post({ ...good, company_website: "http://spam.example" }); j = await r.json();
check(r.status === 200 && j.ok && sent.length === 1, "honeypot submission silently dropped");

r = await post({ ...good, state: "MA" });
check(r.status === 400, "rejects unsupported state");
r = await post({ ...good, phone: "", email: "" });
check(r.status === 400, "requires phone or email");
r = await post({ ...good, consent: false });
check(r.status === 400, "requires consent");
r = await post({ ...good, email: "not-an-email" });
check(r.status === 400, "rejects invalid email");
r = await post({ ...good, name: "<script>x</script>", notes: "<b>hi</b>" });
check(sent.at(-1)?.body.html.includes("&lt;script&gt;") && !sent.at(-1)?.body.html.includes("<b>hi</b>"), "escapes HTML in email");
r = await post(good, {});
check(r.status === 503, "returns 503 when env vars missing");

// form-encoded submission
const fd = new URLSearchParams({ ...good, consent: "on" });
r = await onRequestPost({ request: new Request("https://example.com/api/inquiry", { method: "POST", body: fd }), env });
check(r.status === 200, "accepts form-encoded submission");

if (failures) { console.error(failures + " failure(s)"); process.exit(1); }
console.log("All inquiry function tests passed.");
