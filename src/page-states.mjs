import { F, VERIFIED, VERIFIED_LABEL, faqHtml, sourcesHtml, leadForm, link, DISCLAIMER_SHORT, uplBox, crisisSteps, qaLinksHtml } from "./common.mjs";

const comparisonTable = () => `<div class="table-scroll"><table>
<caption>2026 nursing home Medicaid figures: Maine, New Hampshire, and Vermont (last verified ${VERIFIED_LABEL})</caption>
<thead><tr><th scope="col">2026 rule</th><th scope="col">Maine (MaineCare)</th><th scope="col">New Hampshire</th><th scope="col">Vermont (Choices for Care)</th></tr></thead>
<tbody>
${[
  ["Single applicant resource limit", "individualLimit"],
  ["Community spouse resource allowance (CSRA)", "csra"],
  ["Community spouse monthly income allowance (MMNA)", "mmna"],
  ["Applicant income standard", "incomeStandard"],
  ["Transfer penalty divisor", "penaltyDivisor"],
  ["Look-back period", null],
  ["Home equity limit", "homeEquity"],
  ["Are IRAs countable?", "ira"],
  ["Annuity remainder-beneficiary rule", "annuity"],
  ["Median nursing home cost, semi-private room (CareScout 2025)", "semiPrivate"],
].map(([label, key]) => `<tr><th scope="row">${label}</th>${["ME", "NH", "VT"].map((c) => `<td>${key === null ? "60 months" : key === "semiPrivate" ? F[c].semiPrivate + " a month" : F[c][key]}</td>`).join("")}</tr>`).join("\n")}
</tbody></table></div>`;

const stateCards = (p) => `<div class="grid grid-3 state-cards">
${["ME", "NH", "VT"].map((c) => { const s = F[c]; return `<article class="card"><h3><a href="${link(p, "/" + s.slug + "/")}">${s.name} Medicaid nursing home guide</a></h3><p><strong>Program:</strong> ${s.program}</p><p><strong>At-home spouse (2026):</strong> ${s.csraShort}</p><p><strong>Median semi-private nursing home cost:</strong> ${s.semiPrivate} a month</p><p><a class="btn btn-secondary" href="${link(p, "/" + s.slug + "/")}">Open the ${s.name} guide</a></p></article>`; }).join("\n")}
</div>`;

const homeFaqs = [
  { q: "What is the Medicaid asset limit for a single nursing home applicant in Maine, New Hampshire, and Vermont in 2026?", a: "In 2026, Maine starts from a $2,000 base limit and excludes up to $8,000 of savings; New Hampshire uses $2,500, with resources between $2,500 and $7,500 disregarded for nursing facility applicants age 18 or older; and Vermont uses a $2,000 resource maximum." },
  { q: "How much can the at-home spouse keep when the other spouse enters a nursing home in 2026?", a: "The 2026 federal maximum community spouse resource allowance is $162,660. Maine and Vermont let the at-home spouse keep the couple's countable assets up to $162,660. New Hampshire protects the greatest of half the couple's countable resources or $32,532, up to $162,660." },
  { q: "How much does a nursing home cost in northern New England?", a: "According to the CareScout 2025 Cost of Care Survey, the median monthly cost of a semi-private nursing home room is about $13,976 in Maine, $12,243 in New Hampshire, and $14,113 in Vermont." },
  { q: "What is the Medicaid look-back period in Maine, New Hampshire, and Vermont?", a: "All three states review gifts and transfers for less than fair market value made during the 60 months before a long-term care Medicaid application. A transfer can cause a penalty period during which Medicaid will not pay for nursing home care." },
  { q: "Can families still plan after a parent is already in a nursing home?", a: "Often, yes. Some lawful planning options can still exist after admission, which is why it is called crisis planning. Because gifts, deeds, and annuity purchases can trigger penalties if done incorrectly, families should speak with an elder-law attorney licensed in their state before moving money or property." },
  { q: "Is New England Medicaid Guide a law firm or an insurance agency?", a: "No. New England Medicaid Guide is an independent educational resource. It is not a law firm, does not give legal or financial advice, and does not sell or solicit insurance. Inquiries are routed to licensed state providers only when the family asks for an introduction." }
];

export const home = {
  path: "/",
  nav: "Home",
  title: "New England Medicaid Guide: 2026 Nursing Home Crisis & Spend-Down Rules for Maine, NH & Vermont",
  description: "Plain-English 2026 nursing home Medicaid crisis and spend-down guide for Maine, New Hampshire, and Vermont: asset limits, spousal protections (CSRA), annuities, IRAs, and free state checklists.",
  h1: "Parent or spouse in a nursing home? Protect assets in a Maine, New Hampshire, or Vermont Medicaid crisis",
  faqs: homeFaqs,
  body: (p) => `
<section class="hero">
<p class="eyebrow">Maine &middot; New Hampshire &middot; Vermont &middot; 2026 rules</p>
<h1>Parent or spouse in a nursing home? Protect assets in a Maine, New Hampshire, or Vermont Medicaid crisis</h1>
<p class="answer"><strong>Short answer:</strong> When a spouse or parent enters a nursing home in Maine, New Hampshire, or Vermont, Medicaid long-term care has strict asset limits (about $2,000 to $7,500 for a single applicant in 2026), but a married at-home spouse can keep up to $162,660 of the couple's countable assets. The exact rules differ by state. Start with the free 60-second Crisis Asset Protection Estimator, then ask for a free review from a licensed specialist in your state.</p>
<p class="lede">A hospital discharge to a nursing home can force families to make financial decisions within days. This guide explains, in plain English, the 2026 nursing home Medicaid rules in Maine, New Hampshire, and Vermont. It is free educational information and can match families who ask with a licensed elder-law attorney or licensed long-term care planning specialist.</p>
<div class="cta-row"><a class="btn btn-primary" href="${link(p, "/spend-down-calculator/")}">Start the 60-second Crisis Estimator</a><a class="btn btn-secondary" href="#inquiry">Request a free specialist review</a></div>
<p class="meta">${VERIFIED}</p>
</section>

<div class="callout"><span class="callout-title">Please pause before signing or giving anything away</span><p>Before signing a nursing home admission agreement as the "responsible party," transferring a house, or giving money to children, consider speaking with a qualified elder-law attorney licensed in your state. Well-meant steps can create personal liability or Medicaid penalty periods.</p></div>

${uplBox(p)}

${crisisSteps(p, "#inquiry")}

<h2 id="states">Choose your state</h2>
${stateCards(p)}

<h2 id="comparison">2026 comparison: Maine vs. New Hampshire vs. Vermont</h2>
${comparisonTable()}

<h2 id="how-crisis-planning-works">How crisis Medicaid planning works</h2>
<p>Crisis planning means lawful planning done when nursing home care is imminent or has already begun. The right approach depends heavily on whether the person needing care is married.</p>
<div class="grid grid-3">
<article class="card"><h3>Married couple: CSRA and a Medicaid-compliant annuity</h3><p>The couple's countable assets are assessed together. The at-home (community) spouse keeps a protected amount, the CSRA. Assets above that may be spent on care or, in some cases, converted into an income stream for the at-home spouse through a Medicaid-compliant annuity that meets state remainder-beneficiary rules. <em>Example:</em> a New Hampshire couple with $100,000 in countable assets would protect half ($50,000) for the at-home spouse.</p></article>
<article class="card"><h3>Single applicant: know the 2026 limit first</h3><p>For a single, widowed, or divorced applicant, the first step is comparing countable assets with the 2026 limit: a $2,000 base plus up to $8,000 of excluded savings in Maine, $2,500 with $2,500 to $7,500 disregarded in New Hampshire, and $2,000 in Vermont. The estimator shows an illustration of the amount above the limit, and a licensed specialist can review the options before anything is moved.</p></article>
<article class="card"><h3>IRAs and retirement accounts</h3><p>Retirement accounts are often the largest asset a family has, and each state treats them differently. Maine counts IRAs as savings but excludes up to $8,000 of savings; New Hampshire counts IRAs; Vermont excludes retirement funds in specific situations and has a special rule for married couples. See your state page for details.</p></article>
</div>

${qaLinksHtml(p)}

<h2>Free 2026 state checklists</h2>
<p>Each checklist walks through the first days of a nursing home admission, the documents to gather, and the 2026 figures for that state. <a href="${link(p, "/crisis-checklist/")}">Choose your state's checklist</a>, or read the <a href="${link(p, "/emergency-medicaid-spend-down-checklist/")}">emergency Medicaid spend-down checklist</a>.</p>

<div class="disclaimer-box"><strong>Compliance note:</strong> ${DISCLAIMER_SHORT} New England Medicaid Guide is not a law firm, does not sell or solicit insurance or annuities, and is not affiliated with MaineCare, NH DHHS, Vermont Medicaid, or any government agency.</div>

${leadForm(p, { id: "inquiry", state: "", magnet: "home-crisis-guide", title: "Request a free licensed specialist review", intro: "Choose your state and we'll show your state's 2026 crisis checklist summary right away. Check the optional introduction box if you would like to be matched with a licensed elder-law attorney or licensed long-term care planning specialist in your state for a free review.", button: "Send my request" })}

${faqHtml(homeFaqs)}
<h2>Sources</h2>
<p>See the <a href="${link(p, "/methodology/")}">methodology and sources page</a> for every source used on this site.</p>
`
};

const STATE_CONTENT = {
  ME: {
    title: "Maine Medicaid (MaineCare) Nursing Home & Spend-Down Rules 2026 | New England Medicaid Guide",
    description: "2026 MaineCare nursing home Medicaid rules: $2,000 asset limit plus $8,000 savings exclusion, $162,660 community spouse allowance, $13,339 penalty divisor, IRA and annuity rules, with worked examples.",
    h1: "Maine Medicaid (MaineCare) nursing home and spend-down guide (2026)",
    answer: "In 2026, a single MaineCare nursing home applicant can generally have $2,000 in countable assets plus up to $8,000 of excluded savings, while a married at-home spouse can keep the couple's countable assets up to $162,660. Maine calculates transfer penalties using $13,339 a month.",
    magnetButton: "Get Free Maine 2026 First-72-Hours Nursing-Home & CSRA Checklist",
    rules: [
      ["Single applicant asset limit", "$2,000 base limit, plus up to $8,000 of excluded savings ($12,000 for a couple)"],
      ["Community spouse asset allowance (CSRA)", "The community spouse keeps the couple's countable assets up to $162,660. Maine applies this as a ceiling, and its 2026 guidelines state no minimum."],
      ["Community spouse monthly income allowance", "Federal standards: $2,705 minimum (from July 1, 2026) up to $4,066.50"],
      ["Nursing facility income limit", "$2,982 a month; MaineCare also has a medically needy spend-down"],
      ["Personal needs allowance", "$40 a month"],
      ["Transfer penalty divisor", "$13,339 a month (Maine's average nursing facility private rate)"],
      ["Look-back period", "60 months"],
      ["Home equity limit", "$750,000 (MaineCare Eligibility Manual)"],
      ["IRAs", "Countable as savings; IRAs are listed within Maine's savings exclusion of up to $8,000 for an individual"],
      ["Annuities", "State of Maine must be named remainder beneficiary in the first position, or second after the community spouse or a minor or disabled child"],
      ["Median nursing home cost (CareScout 2025)", "$13,976 a month semi-private; $14,904 private"]
    ],
    married: "A married Maine couple has $250,000 in countable assets, not counting the home where the at-home spouse lives. Under Maine's ceiling rule, the at-home spouse may keep up to $162,660. The nursing home spouse's share is tested against the $2,000 limit, and Maine applies the up-to-$8,000 savings exclusion to the amount left for the nursing home spouse, which can reduce the excess further. In this illustration, roughly $250,000 - $162,660 - $2,000 = $85,340 is above the protected amounts and would need to be addressed, for example through care costs, exempt purchases, or planning discussed with a Maine elder-law attorney.",
    single: "A single Maine widow has $90,000 in countable savings. After the $2,000 limit and up to $8,000 savings exclusion, about $80,000 is above the limit. If part of that were given away, Maine would divide the gift by $13,339 to find the penalty in months: a $40,017 gift would equal about 3 months of ineligibility.",
    annuityIra: "<p><strong>Annuities.</strong> Under the MaineCare Eligibility Manual, an annuity bought on or after February 8, 2006 by a long-term care applicant is treated as a transfer unless it meets specific exceptions (for example, it is an IRA annuity, was bought with IRA proceeds, or is irrevocable, non-assignable, actuarially sound, and pays equal amounts). Separately, the purchase is treated as a transfer for less than fair market value unless the State of Maine is named remainder beneficiary in the first position for the total Medicaid paid, or in the second position after the community spouse or a minor or disabled child.</p><p><strong>IRAs.</strong> Maine includes IRAs in its definition of savings. Up to $8,000 of savings for an individual ($12,000 for a couple) may be excluded, and any amount over that counts toward the asset limit. A retirement fund is countable when the owner can withdraw a lump sum, but can be excluded if the owner is eligible for periodic retirement benefits, which may then count as income.</p>",
    faqs: [
      { q: "What is the MaineCare asset limit for a single nursing home applicant in 2026?", a: "Maine starts from a $2,000 base asset limit for a single applicant and excludes up to $8,000 of savings, and Maine's definition of savings includes IRAs. Some assets, such as a primary residence within the equity limit, one vehicle, and household goods, generally do not count." },
      { q: "How much can the at-home spouse keep in Maine in 2026?", a: "Under Maine's 2026 guidelines, the community spouse may keep the couple's countable assets up to $162,660. Maine uses this as a ceiling rather than a half-the-assets split, and its chart states no minimum. The allowance can sometimes be raised at a hearing if the at-home spouse's income is too low." },
      { q: "What is the MaineCare transfer penalty divisor for 2026?", a: "Maine's 2026 guidelines list $13,339 as the average cost of a nursing facility private rate in Maine, which is also the penalty divisor. A gift is divided by $13,339 to find the number of months of ineligibility." },
      { q: "Are IRAs counted for MaineCare nursing home eligibility?", a: "Yes, IRAs are generally countable, but Maine lists IRAs within its savings exclusion, so up to $8,000 of savings, including IRAs, may be excluded for an individual." },
      { q: "Does a Medicaid annuity in Maine have to name the state as beneficiary?", a: "Yes. Maine treats the purchase of an annuity as a transfer for less than fair market value unless the State of Maine is named remainder beneficiary in the first position, or second after the community spouse or a minor or disabled child." },
      { q: "How much does a nursing home cost in Maine?", a: "The CareScout 2025 Cost of Care Survey puts the median cost of a semi-private nursing home room in Maine at about $13,976 a month, and a private room at about $14,904 a month." }
    ]
  },
  NH: {
    title: "New Hampshire Medicaid Nursing Home & Crisis Spend-Down Rules 2026 | New England Medicaid Guide",
    description: "2026 New Hampshire Medicaid nursing home rules: $2,500 resource limit, protected resource amount $32,532 to $162,660, $423.82 daily penalty divisor, IRA and annuity rules, with worked examples.",
    h1: "New Hampshire Medicaid nursing home and crisis spend-down guide (2026)",
    answer: "In 2026, a single New Hampshire nursing home applicant has a $2,500 resource limit, with resources between $2,500 and $7,500 disregarded, and the at-home spouse keeps the greatest of half the couple's countable resources or $32,532, up to $162,660. New Hampshire calculates transfer penalties using $423.82 a day.",
    magnetButton: "Get Free New Hampshire 2026 Crisis Spend-Down Checklist",
    rules: [
      ["Single applicant resource limit", "$2,500, with resources between $2,500 and $7,500 disregarded for nursing facility applicants age 18 or older"],
      ["Protected resource amount (CSRA)", "The greatest of half the couple's countable resources or $32,532, up to $162,660; a court order or appeal can set more"],
      ["Community spouse income allowance", "$2,705 base plus shelter costs above $812, up to $4,067 a month"],
      ["Nursing facility income standard", "$2,982 a month income cap, with a medically needy route above the cap, so a Miller Trust is generally not required"],
      ["Transfer penalty divisor", "$423.82 a day, about $12,892.60 a month (effective July 1, 2026)"],
      ["Look-back period", "60 months"],
      ["Home equity limit", "$752,000"],
      ["IRAs", "Countable resource; the balance after any early-withdrawal penalty is counted"],
      ["Annuities", "Must name the State of New Hampshire as contingent or secondary beneficiary, or as primary beneficiary if a spouse, minor child, or disabled child exists but none is named primary"],
      ["Median nursing home cost (CareScout 2025)", "$12,243 a month semi-private; $13,444 private"]
    ],
    married: "A married New Hampshire couple has $100,000 in countable resources. Half is $50,000, which is more than the $32,532 minimum and less than the $162,660 maximum, so the at-home spouse's protected resource amount is $50,000. After the nursing home spouse's $2,500 limit, about $47,500 is above the protected amounts. With $40,000 in countable resources, half would be $20,000, so the $32,532 minimum would apply instead.",
    single: "A single New Hampshire resident enters a nursing home with $80,000 in countable resources. With the $2,500 limit and the disregard up to $7,500, about $72,500 is above the limit. If $42,382 were given away, New Hampshire would divide by $423.82 a day, which equals about 100 days of ineligibility.",
    annuityIra: "<p><strong>Annuities.</strong> Under NH DHHS Medical Assistance Manual 411, an annuity must meet conditions such as being actuarially sound with equal or near-equal payments, and must name the State of New Hampshire as contingent beneficiary if a spouse, minor child, or disabled child is primary, or as secondary beneficiary if there is none. If such a family member exists but none is named primary, the State must be the primary beneficiary. An annuity that does not meet the conditions is counted in full.</p><p><strong>IRAs.</strong> NH DHHS Adult Assistance Manual 411 treats an Individual Retirement Account as a countable resource, counting the balance after deducting any penalty for early withdrawal.</p>",
    faqs: [
      { q: "What is the New Hampshire Medicaid asset limit for nursing home care in 2026?", a: "The resource limit is $2,500 for a single applicant, but for nursing facility applicants age 18 or older, resources between $2,500 and $7,500 are disregarded." },
      { q: "How much can the at-home spouse keep in New Hampshire in 2026?", a: "New Hampshire's protected resource amount is the greatest of half the couple's combined countable resources or the minimum standard of $32,532, up to a maximum of $162,660. A court order or administrative appeal can set a higher amount." },
      { q: "What is the New Hampshire Medicaid penalty divisor for 2026?", a: "New Hampshire's statewide average private pay rate, used as the transfer penalty divisor, is $423.82 a day, or about $12,892.60 a month, effective July 1, 2026." },
      { q: "Are IRAs counted for New Hampshire Medicaid nursing home eligibility?", a: "Yes. New Hampshire treats an IRA as a countable resource, counting the balance after any penalty for early withdrawal." },
      { q: "Is New Hampshire a Miller Trust state for nursing home Medicaid?", a: "New Hampshire applies a $2,982 monthly income cap, but above the cap a resident can qualify under medically needy rules, so a Miller (qualified income) trust is generally not required. Confirm with NH DHHS or an elder-law attorney." },
      { q: "How much does a nursing home cost in New Hampshire?", a: "The CareScout 2025 Cost of Care Survey puts the median cost of a semi-private nursing home room in New Hampshire at about $12,243 a month, and a private room at about $13,444 a month." }
    ]
  },
  VT: {
    title: "Vermont Medicaid (Choices for Care) Nursing Home & Asset Protection Rules 2026 | New England Medicaid Guide",
    description: "2026 Vermont Choices for Care long-term care Medicaid rules: $2,000 resource limit, $162,660 community spouse resource allocation, $12,535.13 monthly penalty divisor, IRA and annuity rules, with worked examples.",
    h1: "Vermont Medicaid (Choices for Care) nursing home and asset-protection guide (2026)",
    answer: "In 2026, a Vermont long-term care Medicaid applicant has a $2,000 resource maximum, and the at-home spouse can keep up to the $162,660 community spouse resource allocation maximum. Vermont calculates transfer penalties using $12,535.13 a month ($417.84 a day).",
    magnetButton: "Get Free Vermont 2026 Nursing-Home & Asset-Protection Checklist",
    rules: [
      ["Single applicant resource maximum", "$2,000"],
      ["Community spouse resource allocation (CSRA)", "Vermont deducts the greatest of the CSRA maximum of $162,660, an amount set at a fair hearing, or an amount transferred under a court order"],
      ["Community spouse income allocation", "$2,707 standard income allocation, up to $4,066.50 maximum income allocation"],
      ["Institutional income standard", "$2,982 a month for an individual; a medically needy route also exists"],
      ["Personal needs allowance", "$79.93 a month"],
      ["Transfer penalty divisor", "$12,535.13 a month, $417.84 a day (effective October 1, 2025, as listed in the 2026 standards)"],
      ["Look-back period", "60 months"],
      ["Home equity limit", "$752,000"],
      ["IRAs and retirement funds", "Excluded in specific situations (for example, when drawn down consistent with life expectancy); for a married long-term care applicant, an IRA or work-related pension can be treated as excluded for the spouse's benefit without changing title"],
      ["Annuities", "Vermont Medicaid must be named first remainder beneficiary, or secondary after the community spouse or a minor or disabled child"],
      ["Median nursing home cost (CareScout 2025)", "$14,113 a month semi-private; $15,528 private"]
    ],
    married: "A married Vermont couple has $220,000 in countable resources. Because Vermont deducts the CSRA maximum, the at-home spouse may keep up to $162,660. After the applicant's $2,000 resource maximum, about $220,000 - $162,660 - $2,000 = $55,340 is above the protected amounts in this illustration. A couple with $120,000 would be under the $162,660 maximum, so the at-home spouse could generally keep all of it.",
    single: "A single Vermont resident enters a nursing home with $70,000 in countable resources. After the $2,000 resource maximum, about $68,000 is above the limit. If $37,605.39 were given away, Vermont would divide by $12,535.13, which equals about 3 months of ineligibility.",
    annuityIra: "<p><strong>Annuities.</strong> Under Vermont's Health Benefits Eligibility and Enrollment Rules, Part 4, section 25.03, an annuity purchased on or after February 8, 2006 by a long-term care applicant or community spouse must name Vermont Medicaid as the first remainder beneficiary up to the amount of Medicaid paid, or as the secondary remainder beneficiary after the community spouse or a minor or disabled child. If Vermont Medicaid is not named in the correct position, the purchase is considered a transfer for less than fair market value. An annuity bought by the applicant must also meet one of the listed alternatives, such as being an IRA annuity or being irrevocable, actuarially sound, and paying in equal amounts.</p><p><strong>IRAs and retirement funds.</strong> Under Part 5 of the Vermont rules, a retirement fund is excluded when the owner must stop working to get payment, cannot receive periodic payments and cannot withdraw a lump sum, or is drawing on the fund at a rate consistent with life expectancy. When a married person seeks long-term care Medicaid, an IRA or work-related pension held by a member of the household does not require a change in title to be treated as an excluded resource for the benefit of the spouse.</p>",
    faqs: [
      { q: "What is the Vermont Medicaid resource limit for nursing home care in 2026?", a: "Vermont's resource maximum for a person applying for long-term care Medicaid is $2,000 in 2026." },
      { q: "How much can the at-home spouse keep in Vermont in 2026?", a: "Vermont's 2026 community spouse resource allocation maximum is $162,660. Vermont's rules deduct the greatest of the CSRA maximum, an amount set at a fair hearing, or an amount transferred under a court order, so the at-home spouse can generally keep countable resources up to $162,660." },
      { q: "What is the Vermont Medicaid transfer penalty divisor?", a: "Vermont lists the average cost to a private patient of nursing facility services, used to calculate penalty periods, as $12,535.13 a month or $417.84 a day, effective October 1, 2025." },
      { q: "Are IRAs counted for Vermont long-term care Medicaid?", a: "Not always. Vermont excludes retirement funds, including IRAs, in specific situations, such as when the owner is drawing on the fund consistent with life expectancy, and has a rule allowing a married couple's IRA or work-related pension to be treated as excluded for the spouse's benefit without changing title." },
      { q: "Does a Medicaid annuity in Vermont have to name the state as beneficiary?", a: "Yes. Vermont Medicaid must be named first remainder beneficiary, or secondary remainder beneficiary after the community spouse or a minor or disabled child." },
      { q: "How much does a nursing home cost in Vermont?", a: "The CareScout 2025 Cost of Care Survey puts the median cost of a semi-private nursing home room in Vermont at about $14,113 a month, and a private room at about $15,528 a month." }
    ]
  }
};

function statePage(code) {
  const s = F[code];
  const c = STATE_CONTENT[code];
  const others = ["ME", "NH", "VT"].filter((x) => x !== code);
  return {
    path: "/" + s.slug + "/",
    nav: s.name,
    title: c.title,
    description: c.description,
    h1: c.h1,
    state: code,
    faqs: c.faqs,
    body: (p) => `
<nav class="crumbs" aria-label="Breadcrumb"><a href="${link(p, "/")}">Home</a> &rsaquo; <span>${s.name}</span></nav>
<section class="hero">
<p class="eyebrow">${s.name} &middot; ${s.program} &middot; 2026</p>
<h1>${c.h1}</h1>
<p class="answer"><strong>Short answer:</strong> ${c.answer}</p>
<div class="cta-row"><a class="btn btn-primary" href="${link(p, "/spend-down-calculator/")}">Start the 60-second Crisis Estimator</a><a class="btn btn-secondary" href="#checklist">Request a free ${s.name} specialist review</a></div>
<p><a href="#checklist">${c.magnetButton}</a></p>
<p class="meta">${VERIFIED}</p>
</section>

${uplBox(p)}

${crisisSteps(p, "#checklist")}

<h2 id="rules">2026 ${s.name} nursing home Medicaid rules</h2>
<div class="table-scroll"><table>
<caption>${s.program}: 2026 long-term care figures (last verified ${VERIFIED_LABEL})</caption>
<thead><tr><th scope="col">Rule</th><th scope="col">2026 figure</th></tr></thead>
<tbody>
${c.rules.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join("\n")}
</tbody></table></div>
<p>Administered by: ${s.agency}.</p>

<h2 id="married-example">Worked example: married couple in ${s.name}</h2>
<p>${c.married}</p>
<p class="meta">Illustration only, using 2026 figures. Actual results depend on exempt assets, account ownership, income, and how the state treats each asset.</p>

<h2 id="single-example">Worked example: single applicant in ${s.name}</h2>
<p>${c.single}</p>
<p class="meta">Illustration only. Never give away money or property to qualify for Medicaid without advice from an elder-law attorney licensed in ${s.name}.</p>

<h2 id="annuities-iras">${s.name} annuity and IRA rules</h2>
${c.annuityIra}
<div class="callout"><span class="callout-title">Educational information only</span><p>This is not legal, tax, or financial advice and not a recommendation or offer to buy any annuity or insurance product.</p></div>

${leadForm(p, { id: "checklist", state: code, magnet: s.leadMagnet, title: c.magnetButton, intro: "Enter your email and we'll show the " + s.name + " 2026 checklist summary on this page right away. Check the optional introduction box to ask for a free review from a licensed " + s.name + " elder-law attorney or licensed long-term care planning specialist.", button: c.magnetButton })}

${faqHtml(c.faqs)}

${qaLinksHtml(p)}

<h2>Other state guides</h2>
<ul>${others.map((o) => `<li><a href="${link(p, "/" + F[o].slug + "/")}">${F[o].name} Medicaid nursing home guide (2026)</a></li>`).join("")}<li><a href="${link(p, "/")}">Compare Maine, New Hampshire, and Vermont side by side</a></li></ul>

<h2>Sources</h2>
${sourcesHtml(code)}
`
  };
}

export const maine = statePage("ME");
export const newHampshire = statePage("NH");
export const vermont = statePage("VT");
