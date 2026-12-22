
import { VERIFIED, faqHtml, formBlock } from "./common.mjs";

const calcFaqs = [
  { q: "Is this Medicaid spend-down calculator accurate for my situation?", a: "It is an educational estimate based on 2026 published Maine and New Hampshire figures. It does not account for every exempt asset, the snapshot date, income allocation, or agency decisions. Use it to prepare questions for a qualified elder-law attorney." },
  { q: "What are countable assets?", a: "Generally cash, bank accounts, investments, and other resources that Medicaid counts. The primary home (within equity limits), one vehicle, household goods, and certain burial arrangements are often exempt." },
  { q: "Is my information saved?", a: "No. The estimator runs entirely in your browser. Nothing you enter is sent to a server or stored." }
];

export const calculator = {
  path: "/spend-down-calculator/",
  nav: "Estimator",
  title: "Maine & NH Medicaid Spend-Down and Penalty Period Estimator (2026)",
  description: "Free client-side estimator for Maine and New Hampshire nursing home Medicaid: illustrative community spouse protected amount, excess countable assets, income standard check, and gift penalty estimate.",
  h1: "Maine & NH Medicaid spend-down and penalty period estimator",
  scripts: ["assets/calculator.js"],
  faqs: calcFaqs,
  body: (p) => `
<p class="eyebrow">Free estimator &middot; runs in your browser</p>
<h1>Maine &amp; NH Medicaid spend-down and penalty period estimator</h1>
<p class="lede">Enter a few rough numbers to see an illustrative picture of what may be protected and what excess countable assets a family might need to plan around. Nothing you enter leaves your device.</p>
<p class="meta">${VERIFIED}</p>

<form class="calc" id="calc-form" novalidate>
<div class="grid grid-2">
<div class="field"><label for="c-state">State</label><select id="c-state" name="state"><option value="ME">Maine (MaineCare)</option><option value="NH">New Hampshire</option></select></div>
<div class="field"><label for="c-marital">Marital status of the person needing care</label><select id="c-marital" name="marital"><option value="married">Married, spouse living at home</option><option value="single">Single, widowed, or divorced</option></select></div>
</div>
<div class="grid grid-2">
<div class="field"><label for="c-assets">Approximate countable assets ($)</label><input id="c-assets" name="assets" inputmode="decimal" placeholder="e.g. 150000"><p class="hint">For married couples, include both spouses' countable assets. Leave out the home, one vehicle, and household goods.</p></div>
<div class="field"><label for="c-income">Approximate monthly income of the person needing care ($)</label><input id="c-income" name="income" inputmode="decimal" placeholder="e.g. 2400"></div>
</div>
<div class="field"><label for="c-gifts">Optional: gifts or transfers in the last 60 months ($)</label><input id="c-gifts" name="gifts" inputmode="decimal" placeholder="e.g. 0"><p class="hint">Used only to illustrate a possible penalty period.</p></div>
<button class="btn btn-primary" type="submit">Calculate estimate</button>
</form>
<div class="results" id="calc-results" role="region" aria-live="polite" aria-label="Estimate results" hidden></div>
<noscript><p class="callout">The estimator needs JavaScript. You can still read the figures on our <a href="${p}maine-medicaid-planning/">Maine</a> and <a href="${p}new-hampshire-medicaid-planning/">New Hampshire</a> guides.</p></noscript>

<h2>How the estimate works</h2>
<ul>
<li><strong>Maine, married:</strong> the at-home spouse may keep countable assets up to $162,660 (2026 ceiling). The estimate also assumes the nursing home spouse may keep about $2,000.</li>
<li><strong>New Hampshire, married:</strong> the protected amount is half the countable assets, but not less than $32,532 and not more than $162,660. The estimate also assumes the nursing home spouse may keep about $2,500.</li>
<li><strong>Maine, single:</strong> allowance of up to $10,000 ($2,000 base plus up to $8,000 excluded savings).</li>
<li><strong>New Hampshire, single:</strong> allowance of up to $7,500 ($2,500 limit with disregard up to $7,500).</li>
<li><strong>Income:</strong> compared with the $2,982 monthly nursing home income standard.</li>
<li><strong>Penalty:</strong> gifts divided by the 2026 divisor ($13,339/month in Maine; about $12,892.60/month in New Hampshire).</li>
</ul>
<div class="disclaimer-box">This estimator provides general educational information only. It is not an eligibility determination, legal advice, or a recommendation to buy any financial product. Medicaid eligibility is decided by the state agency.</div>
${faqHtml(calcFaqs)}
`
};

export const contact = {
  path: "/contact/",
  nav: "Contact",
  title: "Contact: Ask to Be Connected with a Maine or NH Medicaid Planning Professional",
  description: "Send a short, no-obligation request to be connected with an independent elder-law attorney or licensed specialist who works with Maine and New Hampshire nursing home Medicaid families.",
  h1: "Ask to be connected with a qualified professional",
  scripts: ["assets/site.js"],
  faqs: [],
  body: (p) => `
<p class="eyebrow">No-obligation inquiry</p>
<h1>Ask to be connected with a qualified professional</h1>
<p class="lede">Tell us a little about your situation. If you choose, your request can be shared with an independent elder-law attorney or licensed specialist serving Maine or New Hampshire families.</p>
${formBlock(p)}
`
};

export const disclaimer = {
  path: "/disclaimer/",
  nav: null,
  title: "Disclaimer & Privacy: Northern New England Medicaid Guide",
  description: "Educational disclaimer and privacy information for Northern New England Medicaid Guide: not a law firm, not legal advice, not insurance solicitation, independent of MaineCare and NH DHHS.",
  h1: "Disclaimer and privacy",
  faqs: [],
  body: (p) => `
<h1>Disclaimer and privacy</h1>
<h2>Educational resource only</h2>
<p>Northern New England Medicaid Guide provides general educational information about nursing home Medicaid planning in Maine and New Hampshire. It is <strong>not a law firm</strong>, and nothing on this site is <strong>legal, tax, or financial advice</strong>. Reading this site or sending an inquiry does not create an attorney-client relationship.</p>
<h2>Not an insurance solicitation</h2>
<p>This site does not sell, recommend, or solicit any annuity, insurance policy, or financial product. Descriptions of Medicaid-compliant annuities are educational only.</p>
<h2>Independent of government agencies</h2>
<p>This site is independent and is <strong>not affiliated with, endorsed by, or operated by MaineCare, the Maine Department of Health and Human Services, New Hampshire DHHS</strong>, or any government agency. For official determinations, contact the state agency.</p>
<h2>Figures and accuracy</h2>
<p>We aim to use current published figures and list sources on our state guides. Rules and amounts change. Verify with the state agency or a qualified elder-law attorney before acting.</p>
<h2>Referrals</h2>
<p>If you submit an inquiry, your information may be shared with an independent elder-law attorney or licensed specialist, who may pay a flat fee for marketing or referral services where permitted by law and professional conduct rules. You are never obligated to hire anyone, and you may contact professionals directly.</p>
<h2>Privacy</h2>
<p>The estimator runs in your browser and does not transmit your entries. If you submit the inquiry form, we collect the details you provide (name, phone, email, state, situation, timeline, and notes) to respond to your request and, with your consent, share it with a professional. We do not sell personal information for unrelated marketing. Please do not submit Social Security numbers, account numbers, or detailed medical information.</p>
`
};

export const notFound = {
  path: "/404.html",
  nav: null,
  title: "Page not found | Northern New England Medicaid Guide",
  description: "The page you requested could not be found.",
  h1: "Page not found",
  noindex: true,
  faqs: [],
  body: (p) => `<h1>Page not found</h1><p>Sorry, we couldn't find that page.</p><ul><li><a href="${p}">Home</a></li><li><a href="${p}maine-medicaid-planning/">Maine guide</a></li><li><a href="${p}new-hampshire-medicaid-planning/">New Hampshire guide</a></li><li><a href="${p}emergency-nursing-home-checklist/">72-hour checklist</a></li></ul>`
};
