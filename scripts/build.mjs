
// Builds the static site into dist/. SITE_URL sets canonical/OG/sitemap base (no trailing slash).
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import home from "../src/page-home.mjs";
import { maine, newHampshire } from "../src/page-states.mjs";
import { checklist, married, single, planner } from "../src/page-guides.mjs";
import { calculator, contact, disclaimer, notFound } from "../src/page-misc.mjs";
import { BRAND } from "../src/common.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const SITE_URL = (process.env.SITE_URL || "https://me-nh-medicaid-guide.pages.dev").replace(/\/+$/, "");
const pages = [home, maine, newHampshire, checklist, married, single, planner, calculator, contact, disclaimer, notFound];
const figures = JSON.parse(readFileSync(join(root, "src/data/figures.json"), "utf8"));

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const strip = (s) => String(s).replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&middot;/g, "-").replace(/&[a-z]+;/g, " ").trim();

function prefixFor(path) {
  if (path === "/" || !path.endsWith("/")) return "./";
  const depth = path.split("/").filter(Boolean).length;
  return "../".repeat(depth);
}
function fileFor(path) {
  if (path === "/") return "index.html";
  if (path.endsWith(".html")) return path.slice(1);
  return path.slice(1) + "index.html";
}

const NAV = pages.filter((pg) => pg.nav);

const LOGO = '<svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="14" fill="#1f4e5f"/><path d="M8 20 L13 9 L17 17 L20 12 L23 20" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></svg>';

function layout(pg) {
  const p = prefixFor(pg.path);
  const canonical = SITE_URL + (pg.path === "/404.html" ? "/404.html" : pg.path);
  const nav = NAV.map((n) => `<li><a href="${n.path === "/" ? p : p + n.path.slice(1)}"${n.path === pg.path ? ' aria-current="page"' : ""}>${n.nav}</a></li>`).join("");
  const graph = [];
  const org = { "@type": "Organization", "@id": SITE_URL + "/#organization", name: BRAND, url: SITE_URL + "/", description: "Independent educational resource on emergency nursing home Medicaid planning in Maine and New Hampshire.", areaServed: [{ "@type": "State", name: "Maine" }, { "@type": "State", name: "New Hampshire" }] };
  if (pg.path === "/") {
    graph.push({ "@type": "WebSite", "@id": SITE_URL + "/#website", name: BRAND, url: SITE_URL + "/", publisher: { "@id": SITE_URL + "/#organization" }, inLanguage: "en-US" });
  } else if (!pg.noindex) {
    graph.push({ "@type": "Article", headline: pg.h1, description: pg.description, url: canonical, mainEntityOfPage: canonical, inLanguage: "en-US", dateModified: figures.verifiedOn, author: { "@id": SITE_URL + "/#organization" }, publisher: { "@id": SITE_URL + "/#organization" }, about: ["Medicaid nursing home planning", "Maine", "New Hampshire"] });
    graph.push({ "@type": "BreadcrumbList", itemListElement: [ { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" }, { "@type": "ListItem", position: 2, name: pg.nav || pg.h1, item: canonical } ] });
  }
  graph.push(org);
  if (pg.faqs && pg.faqs.length) graph.push({ "@type": "FAQPage", mainEntity: pg.faqs.map((f) => ({ "@type": "Question", name: strip(f.q), acceptedAnswer: { "@type": "Answer", text: strip(f.a) } })) });
  const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  const scripts = (pg.scripts || []).map((s) => `<script src="${p}${s}" defer></script>`).join("\n");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(pg.title)}</title>
<meta name="description" content="${esc(pg.description)}">
${pg.noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large">'}
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="${pg.path === "/" ? "website" : "article"}">
<meta property="og:site_name" content="${BRAND}">
<meta property="og:title" content="${esc(pg.title)}">
<meta property="og:description" content="${esc(pg.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${esc(pg.title)}">
<meta name="twitter:description" content="${esc(pg.description)}">
<meta name="theme-color" content="#1f4e5f">
<link rel="icon" href="${p}favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${p}assets/styles.css">
<script>window.NNEMG_ROOT=${JSON.stringify(p)};</script>
${scripts}
<script type="application/ld+json">${ld}</script>
</head>
<body>
<a class="skip" href="#main">Skip to main content</a>
<header class="site-header"><div class="wrap header-row">
<a class="brand" href="${p === "./" ? "./" : p}">${LOGO}<span>${BRAND}</span></a>
<nav aria-label="Main"><ul>${nav}</ul></nav>
</div></header>
<div class="notice-bar"><div class="wrap"><p>Independent educational resource for Maine &amp; New Hampshire families. Not a law firm, not legal advice, and not affiliated with MaineCare or NH DHHS.</p></div></div>
<main id="main"><div class="wrap">
${pg.body(p)}
</div></main>
<footer class="site-footer"><div class="wrap">
<div class="footer-grid">
<div><h2>${BRAND}</h2><p>Plain-English information for families facing a nursing home admission in Maine or New Hampshire.</p></div>
<div><h2>State guides</h2><ul><li><a href="${p}maine-medicaid-planning/">Maine (MaineCare)</a></li><li><a href="${p}new-hampshire-medicaid-planning/">New Hampshire</a></li><li><a href="${p}spend-down-calculator/">Spend-down estimator</a></li></ul></div>
<div><h2>Planning guides</h2><ul><li><a href="${p}emergency-nursing-home-checklist/">72-hour checklist</a></li><li><a href="${p}married-couple-asset-protection/">Married couples</a></li><li><a href="${p}single-applicant-crisis-planning/">Single applicants</a></li><li><a href="${p}how-to-find-a-medicaid-planner/">Find a planner</a></li><li><a href="${p}contact/">Contact</a></li><li><a href="${p}disclaimer/">Disclaimer &amp; privacy</a></li></ul></div>
</div>
<div class="footer-disclaimer">
<p><strong>Disclaimer:</strong> ${BRAND} is an independent educational resource. It is not a law firm and does not provide legal, tax, or financial advice. It does not sell, recommend, or solicit insurance or annuity products. It is not affiliated with or endorsed by MaineCare, the Maine Department of Health and Human Services, the New Hampshire Department of Health and Human Services, or any government agency. Information may change; verify with the state agency or a qualified elder-law attorney licensed in your state. If you submit an inquiry, your details may be shared, with your consent, with an independent professional. <a href="${p}disclaimer/">Full disclaimer &amp; privacy</a>.</p>
<p>&copy; ${new Date().getFullYear()} ${BRAND}. Figures last checked ${figures.verifiedOn}.</p>
</div>
</div></footer>
</body>
</html>
`;
}

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
cpSync(join(root, "src/assets"), join(dist, "assets"), { recursive: true });
writeFileSync(join(dist, "favicon.svg"), LOGO.replace(/ aria-hidden="true"/, ' xmlns="http://www.w3.org/2000/svg"'));
writeFileSync(join(dist, ".nojekyll"), "");

for (const pg of pages) {
  const file = join(dist, fileFor(pg.path));
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, layout(pg));
}

const indexable = pages.filter((pg) => !pg.noindex);
writeFileSync(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map((pg) => `  <url><loc>${SITE_URL}${pg.path}</loc><lastmod>${figures.verifiedOn}</lastmod></url>`).join("\n")}
</urlset>
`);

writeFileSync(join(dist, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

const llms = `# ${BRAND}

> Independent educational resource explaining emergency nursing home Medicaid planning for families in Maine and New Hampshire: MaineCare and NH Medicaid asset rules, spousal protections, the 60-month look-back, nursing home costs, and how to find a qualified elder-law attorney or licensed specialist. Not a law firm, not legal advice, not an insurance solicitation, and not affiliated with MaineCare or NH DHHS. Figures last checked ${figures.verifiedOn}.

## Key 2026 figures

- Maine single applicant asset limit: $2,000 base plus up to $8,000 excluded savings.
- Maine community spouse: at-home spouse keeps countable assets up to $162,660 (ceiling; no minimum stated).
- New Hampshire single applicant resource limit: $2,500, with $2,500 to $7,500 disregarded for nursing home applicants 18+.
- New Hampshire community spouse protected resource amount: greater of half the countable resources or $32,532, up to $162,660.
- Nursing home income standard: $2,982/month in both states. Maine has a medically needy spend-down; New Hampshire has a medically needy route above the cap, so a Miller Trust is generally not required.
- Community spouse monthly maintenance needs standard: $2,705 (from July 1, 2026) up to about $4,066.50-$4,067.
- Penalty divisors (2026): Maine $13,339/month; New Hampshire $423.82/day (about $12,892.60/month).
- Look-back period: 60 months in both states.
- Median semi-private nursing home cost (CareScout 2025): Maine $13,976/month; New Hampshire $12,243/month.

## Pages

${indexable.map((pg) => `- [${pg.h1}](${SITE_URL}${pg.path}): ${pg.description}`).join("\n")}

## Optional

- [Disclaimer and privacy](${SITE_URL}/disclaimer/)
`;
writeFileSync(join(dist, "llms.txt"), llms);

writeFileSync(join(dist, "_headers"), `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: DENY\n  Permissions-Policy: geolocation=(), microphone=(), camera=()\n`);

console.log(`Built ${pages.length} pages into dist/ with SITE_URL=${SITE_URL}`);
