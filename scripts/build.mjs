// Builds the static site into dist/. Canonical/OG/sitemap base is always https://newenglandmedicaid.com.
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { home, maine, newHampshire, vermont } from "../src/page-states.mjs";
import { calculator, contact } from "../src/page-guides.mjs";
import { checklistHub, methodology, disclaimer, notFound, CHECKLISTS } from "../src/page-misc.mjs";
import { BRAND, F } from "../src/common.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const SITE_URL = "https://newenglandmedicaid.com";
const pages = [home, maine, newHampshire, vermont, checklistHub, calculator, contact, methodology, disclaimer, notFound];

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const strip = (s) => String(s).replace(/<[^>]+>/g, "").replace(/&middot;/g, "-").replace(/&[a-z]+;/g, " ").replace(/\s+/g, " ").trim();

function prefixFor(path) {
  if (path === "/" || !path.endsWith("/")) return "./";
  return "../".repeat(path.split("/").filter(Boolean).length);
}
function fileFor(path) {
  if (path === "/") return "index.html";
  if (path.endsWith(".html")) return path.slice(1);
  return path.slice(1) + "index.html";
}
const href = (p, path) => (path === "/" ? (p === "./" ? "./" : p) : p + path.slice(1));

const NAV = [
  { path: "/", nav: "Home" },
  { path: "/maine/", nav: "Maine" },
  { path: "/new-hampshire/", nav: "New Hampshire" },
  { path: "/vermont/", nav: "Vermont" },
  { path: "/crisis-checklist/", nav: "Free checklists" },
  { path: "/spend-down-calculator/", nav: "Estimator" },
  { path: "/methodology/", nav: "Methodology" }
];

const LOGO = '<svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="14" fill="#1f4e5f"/><path d="M8 20 L13 9 L17 17 L20 12 L23 20" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></svg>';
const STATES_LD = [{ "@type": "State", name: "Maine" }, { "@type": "State", name: "New Hampshire" }, { "@type": "State", name: "Vermont" }];

function layout(pg) {
  const p = prefixFor(pg.path);
  const canonical = SITE_URL + pg.path;
  const nav = NAV.map((n) => `<li><a href="${href(p, n.path)}"${n.path === pg.path ? ' aria-current="page"' : ""}>${n.nav}</a></li>`).join("");
  const org = { "@type": "Organization", "@id": SITE_URL + "/#organization", name: BRAND, url: SITE_URL + "/", description: "Independent educational resource on emergency nursing home Medicaid planning in Maine, New Hampshire, and Vermont.", areaServed: STATES_LD };
  const website = { "@type": "WebSite", "@id": SITE_URL + "/#website", name: BRAND, url: SITE_URL + "/", publisher: { "@id": SITE_URL + "/#organization" }, inLanguage: "en-US" };
  const graph = [];
  if (!pg.noindex) {
    graph.push(website);
    if (pg.path !== "/") {
      graph.push({ "@type": "Article", headline: pg.h1, description: pg.description, url: canonical, mainEntityOfPage: canonical, inLanguage: "en-US", dateModified: F.verifiedOn, author: { "@id": SITE_URL + "/#organization" }, publisher: { "@id": SITE_URL + "/#organization" }, about: pg.state ? ["Medicaid nursing home planning", F[pg.state].name] : ["Medicaid nursing home planning", "Maine", "New Hampshire", "Vermont"] });
      graph.push({ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" }, { "@type": "ListItem", position: 2, name: pg.nav || pg.h1, item: canonical }] });
    }
  }
  graph.push(org);
  if (pg.faqs && pg.faqs.length) graph.push({ "@type": "FAQPage", mainEntity: pg.faqs.map((f) => ({ "@type": "Question", name: strip(f.q), acceptedAnswer: { "@type": "Answer", text: strip(f.a) } })) });
  const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  const scripts = ["assets/site.js", ...(pg.scripts || [])].map((s) => `<script src="${p}${s}" defer></script>`).join("\n");
  const checklistData = JSON.stringify(CHECKLISTS).replace(/</g, "\\u003c");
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
<script type="application/ld+json">${ld}</script>
</head>
<body>
<a class="skip" href="#main">Skip to main content</a>
<header class="site-header"><div class="wrap header-row">
<a class="brand" href="${href(p, "/")}">${LOGO}<span>${BRAND}</span></a>
<nav aria-label="Main"><ul>${nav}</ul></nav>
</div></header>
<div class="notice-bar"><div class="wrap"><p>Independent educational resource for Maine, New Hampshire &amp; Vermont families. Not a law firm, not legal advice, and not affiliated with MaineCare, NH DHHS, or Vermont Medicaid.</p></div></div>
<main id="main"><div class="wrap">
${pg.body(p)}
</div></main>
<footer class="site-footer"><div class="wrap">
<div class="footer-grid">
<div><h2>${BRAND}</h2><p>Plain-English 2026 information for families facing a nursing home admission in Maine, New Hampshire, or Vermont.</p></div>
<div><h2>State guides</h2><ul><li><a href="${href(p, "/maine/")}">Maine (MaineCare)</a></li><li><a href="${href(p, "/new-hampshire/")}">New Hampshire</a></li><li><a href="${href(p, "/vermont/")}">Vermont (Choices for Care)</a></li><li><a href="${href(p, "/crisis-checklist/")}">Free 2026 checklists</a></li></ul></div>
<div><h2>More</h2><ul><li><a href="${href(p, "/spend-down-calculator/")}">Spend-down estimator</a></li><li><a href="${href(p, "/contact/")}">Contact</a></li><li><a href="${href(p, "/methodology/")}">Methodology &amp; sources</a></li><li><a href="${href(p, "/disclaimer/")}">Disclaimer &amp; privacy</a></li></ul></div>
</div>
<div class="footer-disclaimer">
<p><strong>Disclaimer:</strong> ${BRAND} is an independent educational resource. It is not a law firm and does not provide legal, tax, or financial advice. It does not sell, recommend, or solicit insurance or annuity products. It is not affiliated with or endorsed by MaineCare, the Maine Department of Health and Human Services, the New Hampshire Department of Health and Human Services, the Vermont Agency of Human Services, or any government agency. Information may change; verify with the state agency or a qualified elder-law attorney licensed in your state. If you ask for an introduction, your details may be shared with an independent licensed professional. <a href="${href(p, "/disclaimer/")}">Full disclaimer &amp; privacy</a>.</p>
<p>&copy; ${new Date().getFullYear()} ${BRAND}. Figures last verified ${F.verifiedLabel}.</p>
</div>
</div></footer>
<script type="application/json" id="checklist-data">${checklistData}</script>
${scripts}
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
${indexable.map((pg) => `  <url><loc>${SITE_URL}${pg.path}</loc><lastmod>${F.verifiedOn}</lastmod></url>`).join("\n")}
</urlset>
`);
writeFileSync(join(dist, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

writeFileSync(join(dist, "llms.txt"), `# ${BRAND}

> Independent educational resource explaining 2026 emergency nursing home Medicaid and spend-down rules for families in Maine, New Hampshire, and Vermont: asset limits, community spouse protections (CSRA), income allowances, the 60-month look-back, penalty divisors, IRA and annuity rules, and nursing home costs. Not a law firm, not legal or financial advice, not an insurance solicitation, and not affiliated with any state agency. Figures last verified ${F.verifiedLabel}.

## Key 2026 figures

- Maine (MaineCare): single applicant $2,000 base plus up to $8,000 excluded savings; community spouse keeps countable assets up to $162,660; penalty divisor $13,339/month; IRAs count as savings; median semi-private nursing home cost $13,976/month.
- New Hampshire: single applicant $2,500, with $2,500 to $7,500 disregarded for nursing facility applicants 18+; protected resource amount is the greatest of half the countable resources or $32,532, up to $162,660; penalty divisor $423.82/day (about $12,892.60/month); IRAs countable; median semi-private cost $12,243/month.
- Vermont (Choices for Care): applicant resource maximum $2,000; community spouse resource allocation maximum $162,660; penalty divisor $12,535.13/month ($417.84/day); median semi-private cost $14,113/month.
- All three states: 60-month look-back; $2,982/month nursing home income standard; annuities must name the state as remainder beneficiary in the required position.

## Pages

${indexable.map((pg) => `- [${pg.h1}](${SITE_URL}${pg.path}): ${pg.description}`).join("\n")}
`);

writeFileSync(join(dist, "_headers"), `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: DENY\n  Permissions-Policy: geolocation=(), microphone=(), camera=()\n`);

// Old URLs from the previous Maine & NH structure -> new state hubs (Cloudflare Pages _redirects).
writeFileSync(join(dist, "_redirects"), `/maine-medicaid-planning /maine/ 301
/maine-medicaid-planning/ /maine/ 301
/new-hampshire-medicaid-planning /new-hampshire/ 301
/new-hampshire-medicaid-planning/ /new-hampshire/ 301
/emergency-nursing-home-checklist /crisis-checklist/ 301
/emergency-nursing-home-checklist/ /crisis-checklist/ 301
/free-checklists /crisis-checklist/ 301
/free-checklists/ /crisis-checklist/ 301
/married-couple-asset-protection /#how-crisis-planning-works 301
/married-couple-asset-protection/ /#how-crisis-planning-works 301
/single-applicant-crisis-planning /#how-crisis-planning-works 301
/single-applicant-crisis-planning/ /#how-crisis-planning-works 301
/how-to-find-a-medicaid-planner /methodology/ 301
/how-to-find-a-medicaid-planner/ /methodology/ 301
/about /methodology/ 301
/about/ /methodology/ 301
`);

console.log(`Built ${pages.length} pages into dist/ with SITE_URL=${SITE_URL}`);
