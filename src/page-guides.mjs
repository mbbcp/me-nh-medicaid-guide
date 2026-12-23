import { VERIFIED, faqHtml, link, uplBox, leadForm } from "./common.mjs";

const faqs = [
  { q: "Is the spend-down estimator legal or financial advice?", a: "No. It is an educational illustration using 2026 published figures for Maine, New Hampshire, and Vermont. Actual eligibility depends on exempt assets, income, transfers, and state determinations." }
];

export const calculator = {
  path: "/spend-down-calculator/",
  nav: "Estimator",
  title: "60-Second Crisis Asset Protection Estimator: Medicaid Spend-Down Check for Maine, NH & Vermont (2026)",
  description: "Free 60-second crisis estimator and spend-down check: see an illustration of what may be protected and what may be exposed under 2026 nursing home Medicaid rules in Maine, New Hampshire, and Vermont.",
  h1: "60-second Crisis Asset Protection Estimator and spend-down check (2026)",
  faqs,
  scripts: ["assets/calculator.js"],
  body: (p) => `
<nav class="crumbs" aria-label="Breadcrumb"><a href="${link(p, "/")}">Home</a> &rsaquo; <span>Estimator</span></nav>
<h1>60-second Crisis Asset Protection Estimator and spend-down check (2026)</h1>
<p class="eyebrow">For families whose loved one is in, or entering, a nursing home</p>
<p class="answer"><strong>Short answer:</strong> Enter your state, marital status, countable assets, and any gifts in the last 60 months to see an illustration of how much may be protected and how long a transfer penalty might last under 2026 Maine, New Hampshire, or Vermont figures.</p>
<p class="meta">${VERIFIED}</p>
${uplBox(p)}
<form class="calc" id="calc-form" novalidate>
<div class="grid grid-2">
<div class="field"><label for="c-state">State</label><select id="c-state" name="state"><option value="ME">Maine</option><option value="NH">New Hampshire</option><option value="VT">Vermont</option></select></div>
<div class="field"><label for="c-marital">Marital status</label><select id="c-marital" name="marital"><option value="married">Married (one spouse needs nursing home care)</option><option value="single">Single, widowed, or divorced</option></select></div>
</div>
<div class="grid grid-2">
<div class="field"><label for="c-assets">Countable assets of the couple or applicant ($)</label><input id="c-assets" name="assets" inputmode="decimal" placeholder="e.g. 250000"></div>
<div class="field"><label for="c-income">Applicant's monthly income ($, optional)</label><input id="c-income" name="income" inputmode="decimal"></div>
</div>
<div class="field"><label for="c-gifts">Gifts or transfers in the last 60 months ($, optional)</label><input id="c-gifts" name="gifts" inputmode="decimal"></div>
<button class="btn btn-primary" type="submit">Show my 60-second estimate</button>
</form>
<div class="results" id="calc-results" hidden></div>
<div class="disclaimer-box">Illustration only. Not legal or financial advice. Exempt assets such as the home (while a spouse lives there), one vehicle, and household goods are not counted.</div>
${leadForm(p, { id: "specialist-review", state: "", magnet: "home-crisis-guide", title: "Request a free licensed specialist review of your estimate", intro: "After you see your estimate, share your state and situation. You will see your state's 2026 crisis checklist summary right away. Check the optional introduction box to be matched with a licensed elder-law attorney or licensed long-term care planning specialist in your state for a free review.", button: "Request my free specialist review" })}
${faqHtml(faqs)}
`
};

export const contact = {
  path: "/contact/",
  nav: "Contact",
  title: "Contact & Request a Licensed Specialist Introduction | New England Medicaid Guide",
  description: "Send a request to New England Medicaid Guide for a Maine, New Hampshire, or Vermont 2026 checklist or an optional free introduction to a licensed state specialist.",
  h1: "Contact us",
  body: (p) => leadContact(p)
};
function leadContact(p) {
  return `<h1>Contact us</h1><p>Use the form below to get your state's 2026 checklist summary, and optionally ask for a free introduction to a licensed specialist.</p>
${leadForm(p, { id: "inquiry", state: "", magnet: "contact-request", title: "Send a request", intro: "Choose your state and we'll show your state's checklist summary right away.", button: "Send my request" })}`;
}
