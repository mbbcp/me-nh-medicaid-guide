
import { VERIFIED, faqHtml } from "./common.mjs";

const faqs = [
  { q: "Does Medicare pay for long-term nursing home care in Maine or New Hampshire?", a: "Medicare generally covers only short-term skilled nursing care after a qualifying hospital stay, for up to 100 days, and usually not custodial care. Long-term nursing home care is typically paid privately or, for people who qualify, by Medicaid (called MaineCare in Maine)." },
  { q: "Can a married couple keep more than $2,000 when one spouse enters a nursing home?", a: "Often, yes. Federal spousal impoverishment rules let the spouse who stays at home (the community spouse) keep a protected amount of the couple's countable assets. In 2026 the federal maximum is $162,660, and Maine and New Hampshire apply it differently. See our married couple guide." },
  { q: "Is it too late to plan after a parent is already in a nursing home?", a: "Not necessarily. Planning options can still exist after admission, but some choices, such as gifts or signing certain documents, can create problems if made too quickly. It is usually wise to pause and speak with a qualified elder-law attorney before moving money or property." },
  { q: "Is this site a law firm or an insurance agency?", a: "No. Northern New England Medicaid Guide is an independent educational resource. It is not a law firm, does not give legal advice, and does not sell or solicit insurance. It is not affiliated with MaineCare or New Hampshire DHHS." }
];

export default {
  path: "/",
  nav: "Home",
  title: "Nursing Home Medicaid in Maine & New Hampshire: Emergency Planning Guide",
  description: "What to do when a spouse or parent enters a nursing home in Maine or New Hampshire. Plain-English MaineCare and NH Medicaid rules, a 72-hour checklist, and a spend-down estimator.",
  h1: "What to do when a spouse or parent enters a nursing home in Maine or New Hampshire",
  faqs,
  body: (p) => `
<section class="hero">
<p class="eyebrow">Maine &amp; New Hampshire &middot; Emergency nursing home planning</p>
<h1>What to do when a spouse or parent enters a nursing home in Maine or New Hampshire</h1>
<p class="lede">A hospital discharge to a nursing home can feel overwhelming, and families are often asked to make financial decisions quickly. This guide explains, in plain English, how MaineCare and New Hampshire Medicaid treat assets and income for nursing home care, what protections may exist for a spouse at home, and how to find qualified help.</p>
<div class="cta-row"><a class="btn btn-primary" href="${p}emergency-nursing-home-checklist/">Start with the 72-hour checklist</a><a class="btn btn-secondary" href="${p}spend-down-calculator/">Try the spend-down estimator</a></div>
<p class="meta">${VERIFIED}</p>
</section>

<div class="callout"><span class="callout-title">Please pause before signing or giving anything away</span><p>Before signing a nursing home admission agreement as the "responsible party," transferring a house, or giving money to children, consider speaking with a qualified elder-law attorney. Well-meant steps can sometimes create liability or Medicaid penalty periods.</p></div>

<h2>Start with your state</h2>
<div class="grid grid-2">
<article class="card"><h3><a href="${p}maine-medicaid-planning/">Maine Medicaid (MaineCare) nursing home guide</a></h3><p>Maine lets the at-home spouse keep the couple's countable assets up to <strong>$162,660</strong> (2026). A single applicant has a $2,000 base limit plus up to $8,000 of excluded savings. Median semi-private nursing home cost: about $13,976 a month.</p></article>
<article class="card"><h3><a href="${p}new-hampshire-medicaid-planning/">New Hampshire Medicaid nursing home guide</a></h3><p>New Hampshire protects half the couple's countable resources for the at-home spouse, with a 2026 minimum of <strong>$32,532</strong> and maximum of <strong>$162,660</strong>. Median semi-private nursing home cost: about $12,243 a month.</p></article>
</div>

<h2>Guides for your situation</h2>
<div class="grid grid-3">
<article class="card"><h3><a href="${p}emergency-nursing-home-checklist/">72-hour crisis checklist</a></h3><p>What to gather, what to ask, and what not to sign or spend down in the first days.</p></article>
<article class="card"><h3><a href="${p}married-couple-asset-protection/">Married couples</a></h3><p>Community spouse protections, income allowances, and how Medicaid-compliant annuities work, explained educationally.</p></article>
<article class="card"><h3><a href="${p}single-applicant-crisis-planning/">Single applicants</a></h3><p>Options families discuss for an unmarried parent, including the "half-a-loaf" concept and its risks.</p></article>
<article class="card"><h3><a href="${p}how-to-find-a-medicaid-planner/">How to find a Medicaid planner</a></h3><p>How to vet an elder-law attorney versus a licensed Medicaid annuity specialist, and questions to ask.</p></article>
<article class="card"><h3><a href="${p}spend-down-calculator/">Spend-down estimator</a></h3><p>An illustrative Maine and New Hampshire estimator for protected amounts and excess countable assets.</p></article>
<article class="card"><h3><a href="${p}contact/">Ask for a connection</a></h3><p>Send a short, no-obligation request to be connected with a qualified professional.</p></article>
</div>

<section class="keyfacts"><h2>Key 2026 figures at a glance</h2>
<div class="table-scroll"><table>
<caption>Maine and New Hampshire nursing home Medicaid figures, 2026</caption>
<thead><tr><th scope="col">Figure</th><th scope="col">Maine (MaineCare)</th><th scope="col">New Hampshire</th></tr></thead>
<tbody>
<tr><th scope="row">Single applicant countable asset limit</th><td>$2,000, plus up to $8,000 of excluded savings</td><td>$2,500, with $2,500 to $7,500 disregarded for nursing home applicants 18+</td></tr>
<tr><th scope="row">Community spouse resource allowance (CSRA)</th><td>At-home spouse keeps countable assets up to $162,660 (ceiling; no minimum stated)</td><td>Greater of half the countable resources or $32,532, up to $162,660</td></tr>
<tr><th scope="row">Nursing home income standard</th><td>$2,982/month (medically needy spend-down available above it)</td><td>$2,982/month cap; medically needy route above it</td></tr>
<tr><th scope="row">Community spouse monthly income standard (MMNA)</th><td>$2,705 (from July 1, 2026) to $4,066.50 maximum</td><td>$2,705 plus excess shelter, up to $4,067</td></tr>
<tr><th scope="row">Transfer penalty divisor</th><td>$13,339/month (2026)</td><td>$423.82/day, about $12,892.60/month (from July 1, 2026)</td></tr>
<tr><th scope="row">Look-back period</th><td>60 months</td><td>60 months</td></tr>
<tr><th scope="row">Median semi-private nursing home cost (CareScout 2025)</th><td>$13,976/month</td><td>$12,243/month</td></tr>
</tbody></table></div>
<p class="sources">Sources are listed on each state guide. Always verify with the state agency or a qualified elder-law attorney.</p>
</section>

<h2>About this guide</h2>
<p>Northern New England Medicaid Guide is an independent educational resource for families in Maine and New Hampshire. We are not a law firm, we do not provide legal advice, and we do not sell or recommend insurance products. Our goal is to help you understand the rules well enough to ask good questions and find qualified, properly licensed help.</p>

${faqHtml(faqs)}
`
};
