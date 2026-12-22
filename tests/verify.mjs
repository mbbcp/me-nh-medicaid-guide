// Verifies the built dist/ output.
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
let failures = 0;
const check = (cond, msg) => { if (!cond) { failures++; console.error("FAIL:", msg); } else console.log("ok:", msg); };

const required = ["index.html", "maine-medicaid-planning/index.html", "new-hampshire-medicaid-planning/index.html", "emergency-nursing-home-checklist/index.html", "married-couple-asset-protection/index.html", "single-applicant-crisis-planning/index.html", "how-to-find-a-medicaid-planner/index.html", "spend-down-calculator/index.html", "contact/index.html", "disclaimer/index.html", "404.html", "sitemap.xml", "robots.txt", "llms.txt", "assets/styles.css", "assets/calculator.js", "assets/site.js"];
for (const f of required) check(existsSync(join(dist, f)), "exists " + f);

const htmlFiles = [];
(function walk(d) { for (const e of readdirSync(d)) { const p = join(d, e); if (statSync(p).isDirectory()) walk(p); else if (p.endsWith(".html")) htmlFiles.push(p); } })(dist);

const titles = new Set(), descs = new Set();
for (const f of htmlFiles) {
  const h = readFileSync(f, "utf8");
  const rel = f.slice(dist.length + 1);
  const t = (h.match(/<title>([^<]+)<\/title>/) || [])[1];
  const d = (h.match(/<meta name="description" content="([^"]+)"/) || [])[1];
  check(t && !titles.has(t), rel + " unique title"); titles.add(t);
  check(d && !descs.has(d), rel + " unique description"); descs.add(d);
  check(/<link rel="canonical"/.test(h), rel + " canonical");
  check(/property="og:title"/.test(h), rel + " OpenGraph");
  const ld = (h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [])[1];
  try { const j = JSON.parse(ld); check(Array.isArray(j["@graph"]), rel + " JSON-LD parses"); } catch (e) { check(false, rel + " JSON-LD parses"); }
  check(/not a law firm/i.test(h) && /not affiliated/i.test(h), rel + " footer disclaimer");
  check(!/west virginia|\bWV\b/i.test(h), rel + " no West Virginia references");
  check(!/href="\/(?!\/)/.test(h) && !/src="\/(?!\/)/.test(h), rel + " uses relative links (GitHub Pages subpath safe)");
  // internal link targets exist
  for (const m of h.matchAll(/(?:href|src|action)="(\.{1,2}\/[^"#?]*)/g)) {
    let target = join(dirname(f), m[1]);
    if (m[1].endsWith("/")) target = join(target, "index.html");
    if (m[1].includes("api/")) continue;
    check(existsSync(target), rel + " -> " + m[1]);
  }
}
for (const f of ["sitemap.xml", "robots.txt", "llms.txt"]) check(!/west virginia/i.test(readFileSync(join(dist, f), "utf8")), f + " no West Virginia references");
check(readFileSync(join(dist, "sitemap.xml"), "utf8").split("<loc>").length - 1 === 10, "sitemap lists 10 indexable pages");

// Calculator logic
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
  [{ state: "ME", marital: "single", assets: 60000 }, (r) => r.excess === 50000],
  [{ state: "NH", marital: "single", assets: 60000 }, (r) => r.excess === 52500],
  [{ state: "ME", marital: "single", assets: 5000 }, (r) => r.excess === 0],
  [{ state: "ME", marital: "single", assets: "abc", gifts: 66695 }, (r) => Math.abs(r.penaltyMonths - 5) < 0.01],
  [{ state: "NH", marital: "single", assets: 0, income: 3500, gifts: 42382 }, (r) => r.incomeOverCap && Math.abs(r.penaltyMonths - 42382 / 12892.6) < 0.001],
];
cases.forEach(([inp, fn], i) => { const r = est(inp); check(fn(r), "calculator case " + (i + 1) + " " + JSON.stringify(inp) + " => csra=" + r.csra + " excess=" + r.excess); });
check(readFileSync(join(dist, "spend-down-calculator/index.html"), "utf8").includes('id="calc-form"'), "calculator form present");

if (failures) { console.error(failures + " failure(s)"); process.exit(1); }
console.log("All verification checks passed.");
