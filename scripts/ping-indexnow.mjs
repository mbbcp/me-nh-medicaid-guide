// Submits every URL in the live sitemap.xml to IndexNow (Bing, and other participating engines).
// Usage: node scripts/ping-indexnow.mjs [sitemapUrl]
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const HOST = "newenglandmedicaid.com";
const key = readFileSync(join(root, "indexnow-key.txt"), "utf8").trim();
const sitemapUrl = process.argv[2] || `https://${HOST}/sitemap.xml`;

const keyRes = await fetch(`https://${HOST}/${key}.txt`);
const keyBody = (await keyRes.text()).trim();
console.log(`Key file https://${HOST}/${key}.txt -> HTTP ${keyRes.status}${keyBody === key ? " (matches)" : " (MISMATCH)"}`);

const smRes = await fetch(sitemapUrl);
if (!smRes.ok) { console.error(`Could not fetch ${sitemapUrl}: HTTP ${smRes.status}`); process.exit(1); }
const xml = await smRes.text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()).filter((u) => new URL(u).host === HOST);
console.log(`Sitemap ${sitemapUrl} -> HTTP ${smRes.status}, ${urlList.length} URLs`);

const res = await fetch("https://api.indexnow.org/IndexNow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${key}.txt`, urlList })
});
const text = await res.text();
console.log(`IndexNow -> HTTP ${res.status} ${res.statusText}${text ? " " + text.slice(0, 300) : ""}`);
for (const u of urlList) console.log("  " + u);
process.exit(res.status === 200 || res.status === 202 ? 0 : 1);
