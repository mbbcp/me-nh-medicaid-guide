// Verifies the built dist/ output for New England Medicaid Guide.
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
let failures = 0;
const check = (cond, msg) => { if (!cond) { failures++; console.error("FAIL:", msg); } else console.log("ok:", msg); };

const required = ["index.html", "maine/index.html", "new-hampshire/index.html", "vermont/index.html", "crisis-checklist/index.html", "methodology/index.html", "spend-down-calculator/index.html", "contact/index.html", "disclaimer/index.html", "404.html", "sitemap.xml", "robots.txt", "llms.txt", "_redirects", "assets/styles.css", "assets/calculator.js", "assets/site.js"];
for (const f of required) check(existsSync(join(dist, f)), "exists " + f);
for (const f of ["maine-medicaid-planning", "new-hampshire-medicaid-planning", "emergency-nursing-home-checklist"]) check(!existsSync(join(dist, f)), "old path removed " + f);

const htmlFiles = [];
(function walk(d) { for (const e of readdirSync(d)) { const p = join(d, e); if (statSync(p).isDirectory()) walk(p); else if (p.endsWith(".html")) htmlFiles.push(p); } })(dist);

const titles = new Set(), descs = new Set();
const allFiles = [...htmlFiles, ...["sitemap.xml", "robots.txt", "llms.txt", "_redirects"].map((f) => join(dist, f))];
for (const f of allFiles) {
  const h = readFileSync(f, "utf8");
  const rel = f.slice(dist.length + 1);
  const WV_RE = new RegExp("west[ -_]?" + "vir" + "ginia|\b" + "W" + "V" + "\b|\b" + "W" + "\.\s?" + "Va" + "\b", "i");
  check(!WV_RE.test(h), rel + " no excluded-state references");
  check(!/pages\.dev|github\.io|Northern New England Medicaid Guide/.test(h), rel + " no old domain/brand");
}
for (const f of htmlFiles) {
  const h = readFileSync(f, "utf8");
  const rel = f.slice(dist.length + 1);
  const t = (h.match(/<title>([^<]+)<\/title>/) || [])[1];
  const dsc = (h.match(/<meta name="description" content="([^"]+)"/) || [])[1];
  check(t && !titles.has(t), rel + " unique title"); titles.add(t);
  check(dsc && !descs.has(dsc), rel + " unique description"); descs.add(dsc);
  const canon = (h.match(/<link rel="canonical" href="([^"]+)"/) || [])[1] || "";
  check(canon.startsWith("https://newenglandmedicaid.com/"), rel + " canonical on newenglandmedicaid.com");
  check(/property="og:title"/.test(h) && /property="og:url"/.test(h) && /property="og:description"/.test(h), rel + " OpenGraph");
  const ld = (h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [])[1];
  try { const j = JSON.parse(ld); const types = j["@graph"].map((g) => g["@type"]); check(types.includes("WebSite") || rel === "404.html", rel + " JSON-LD parses with WebSite"); if (rel !== "index.html" && rel !== "404.html") check(types.includes("Article") && types.includes("BreadcrumbList"), rel + " Article + BreadcrumbList"); } catch (e) { check(false, rel + " JSON-LD parses"); }
  check(/not a law firm/i.test(h) && /not affiliated/i.test(h), rel + " footer disclaimer");
  check((h.match(/<h1[ >]/g) || []).length === 1, rel + " single h1");
  for (const l of [...h.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1])) {
    if (/^(https?:|mailto:|tel:|#)/.test(l)) continue;
    const clean = l.split("#")[0].split("?")[0];
    if (!clean) continue;
    let target = clean.startsWith("/") ? join(dist, clean) : join(dirname(f), clean);
    if (clean.endsWith("/")) target = join(target, "index.html");
    check(existsSync(target), rel + " link resolves: " + l);
  }
  const ids = [...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  check(new Set(ids).size === ids.length, rel + " unique ids" + (new Set(ids).size === ids.length ? "" : " " + ids.filter((x, i) => ids.indexOf(x) !== i).join(",")));
}
for (const s of ["maine", "new-hampshire", "vermont"]) {
  const h = readFileSync(join(dist, s, "index.html"), "utf8");
  check(/class="answer"/.test(h) && /<table>/.test(h) && /lead-form/.test(h) && /checklist-result/.test(h), s + " answer-first, table, lead form");
}
check(/state-cards/.test(readFileSync(join(dist, "index.html"), "utf8")), "home state selector cards");
const sm = readFileSync(join(dist, "sitemap.xml"), "utf8");
check(sm.split("<loc>").length - 1 === 13 && ["/maine/", "/new-hampshire/", "/vermont/", "/crisis-checklist/", "/nursing-home-medicaid-married-couple-asset-protection/", "/do-we-have-to-sell-our-house-for-medicaid-new-england/", "/medicaid-compliant-annuity-crisis-planning-new-england/", "/emergency-medicaid-spend-down-checklist/"].every((p) => sm.includes("https://newenglandmedicaid.com" + p)), "sitemap lists 13 pages incl. state hubs, checklists, and 4 crisis Q&A pages");
check(readFileSync(join(dist, "llms.txt"), "utf8").includes("https://newenglandmedicaid.com/vermont/"), "llms.txt points to new domain");

const ctx = { console }; ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(readFileSync(join(dist, "assets/calculator.js"), "utf8"), ctx);
const est = ctx.NNEMGCalc.estimate;
const cases = [
  [{ state: "ME", marital: "married", assets: 100000 }, (r) => r.csra === 100000 && r.excess === 0],
  [{ state: "ME", marital: "married", assets: 300000 }, (r) => r.csra === 162660 && Math.round(r.excess) === 300000 - 164660],
  [{ state: "NH", marital: "married", assets: 100000 }, (r) => r.csra === 50000 && r.excess === 47500],
  [{ state: "NH", marital: "married", assets: 50000 }, (r) => r.csra === 32532],
  [{ state: "NH", marital: "married", assets: 500000 }, (r) => r.csra === 162660],
  [{ state: "VT", marital: "married", assets: 220000 }, (r) => r.csra === 162660 && r.excess === 220000 - 164660],
  [{ state: "VT", marital: "single", assets: 70000 }, (r) => r.excess === 68000],
  [{ state: "VT", marital: "single", assets: 0, gifts: 37605.39 }, (r) => Math.abs(r.penaltyMonths - 3) < 0.001],
  [{ state: "ME", marital: "single", assets: 60000 }, (r) => r.excess === 50000],
  [{ state: "NH", marital: "single", assets: 60000 }, (r) => r.excess === 52500],
];
cases.forEach(([inp, fn], i) => { const r = est(inp); check(fn(r), "calculator case " + (i + 1) + " " + JSON.stringify(inp)); });


// Crisis launch checks: Q&A schema, UPL disclosures, AI crawler access, IndexNow key.
import { QA_LINKS } from "../src/common.mjs";
for (const [u] of QA_LINKS) {
  const h = readFileSync(join(dist, u.slice(1), "index.html"), "utf8");
  const types = JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"].map((g) => g["@type"]);
  check(["FAQPage", "Article", "BreadcrumbList"].every((x) => types.includes(x)), u + " FAQPage + Article + BreadcrumbList");
  check(["/maine/", "/new-hampshire/", "/vermont/", "/spend-down-calculator/"].every((x) => h.includes('href="../' + x.slice(1) + '"')), u + " links to state hubs and estimator");
  check(/upl-disclosure/.test(h) && /specialist-review/.test(h), u + " UPL disclosure and specialist review form");
}
for (const f of ["index.html", "maine/index.html", "new-hampshire/index.html", "vermont/index.html", "spend-down-calculator/index.html"]) {
  const h = readFileSync(join(dist, f), "utf8");
  check(/upl-disclosure/.test(h) && /referral\/matching service/.test(h), f + " UPL-safe referral/matching disclosure");
  check(/Crisis (Asset Protection )?Estimator/.test(h) && /specialist review/i.test(h), f + " crisis estimator and specialist review CTA");
}
check(!/half-a-loaf/i.test(readFileSync(join(dist, "index.html"), "utf8")), "home has no half-a-loaf gifting tangent");
const rb = readFileSync(join(dist, "robots.txt"), "utf8");
for (const b of ["Googlebot", "Bingbot", "OAI-SearchBot", "GPTBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot", "Google-Extended"]) check(rb.includes("User-agent: " + b), "robots.txt allows " + b);
check(rb.includes("Sitemap: https://newenglandmedicaid.com/sitemap.xml"), "robots.txt sitemap");
check(existsSync(join(dist, "llms-full.txt")), "exists llms-full.txt");
const key = readFileSync(join(root, "indexnow-key.txt"), "utf8").trim();
check(/^[0-9a-f]{32}$/.test(key) && readFileSync(join(dist, key + ".txt"), "utf8").trim() === key, "IndexNow key file in dist");

if (failures) { console.error(failures + " failure(s)"); process.exit(1); }
console.log("All verification checks passed.");
