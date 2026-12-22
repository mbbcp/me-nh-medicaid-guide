
import { VERIFIED, faqHtml, srcME, srcNH, ctaBand } from "./common.mjs";

const meFaqs = [
  { q: "What is the MaineCare asset limit for a single nursing home applicant in 2026?", a: "Maine starts from a $2,000 base asset limit for a single applicant and excludes up to $8,000 of savings on top of it. Some assets, such as a primary residence within equity limits, one vehicle, household goods, and certain prepaid burial contracts, generally do not count. Confirm with Maine DHHS Office for Family Independence." },
  { q: "How much can the at-home spouse keep in Maine?", a: "Under Maine's 2026 guidelines, the community spouse may keep the couple's countable assets up to the Community Spouse Asset Allowance of $162,660. Maine uses this as a ceiling rather than a half-the-assets split, and its chart states no minimum. The allowance can sometimes be raised at a hearing if the at-home spouse's income is insufficient." },
  { q: "What happens if income is over the MaineCare nursing home income limit?", a: "The 2026 nursing facility income limit is $2,982 a month. MaineCare also has a medically needy deductible (spend-down): an applicant with income above the limit can become eligible by incurring medical costs equal to the excess over the Protected Income Level." },
  { q: "What is the MaineCare look-back period?", a: "Maine reviews transfers made in the 60 months before a long-term care application. Gifts or transfers for less than fair market value can cause a penalty period, calculated in 2026 using Maine's average nursing facility private rate of about $13,339 a month. Ask an elder-law attorney before making any transfer." }
];

const nhFaqs = [
  { q: "What is the New Hampshire Medicaid asset limit for nursing home care in 2026?", a: "The resource limit is $2,500 for a single applicant, but for nursing home and Choices for Independence applicants age 18 or older, resources between $2,500 and $7,500 are disregarded. Confirm current figures with NH DHHS." },
  { q: "How much can the at-home spouse keep in New Hampshire?", a: "New Hampshire's protected resource amount is the greatest of half the couple's combined countable resources, the minimum standard of $32,532, a court-ordered amount, or an appeals amount, up to a maximum of $162,660 in 2026." },
  { q: "Is New Hampshire a Miller Trust state for nursing home Medicaid?", a: "New Hampshire uses a $2,982 monthly income cap for nursing facility coverage, but above that cap a resident can qualify under medically needy rules when net income is at or below the monthly Medicaid nursing facility rate. Because of that medically needy route, a Miller (qualified income) trust is generally not required in New Hampshire. Confirm with NH DHHS or an elder-law attorney." },
  { q: "What is the New Hampshire Medicaid penalty divisor?", a: "New Hampshire's statewide average private pay rate, used as the transfer penalty divisor, is $423.82 a day, or about $12,892.60 a month, effective July 1, 2026 (the same figure as January 1, 2026). A gift is divided by the divisor to estimate the penalty period in days." }
];

export const maine = {
  path: "/maine-medicaid-planning/",
  nav: "Maine guide",
  title: "MaineCare Nursing Home Medicaid Planning (2026): Assets, Spouse Protections & Costs",
  description: "2026 MaineCare nursing home rules explained: $2,000 asset limit plus $8,000 savings exclusion, $162,660 community spouse allowance, 60-month look-back, and Maine nursing home costs.",
  h1: "Maine Medicaid (MaineCare) nursing home planning: 2026 guide",
  faqs: meFaqs,
  body: (p) => `
<p class="eyebrow">Maine state guide</p>
<h1>Maine Medicaid (MaineCare) nursing home planning: 2026 guide</h1>
<p class="lede">MaineCare, run by the Maine Department of Health and Human Services Office for Family Independence (OFI), can pay for long-term nursing facility care for Maine residents who meet medical and financial rules. This guide explains the main 2026 rules families ask about.</p>
<p class="meta">${VERIFIED}</p>

<section class="keyfacts"><h2>Maine 2026 key figures</h2>
<ul>
<li><strong>Single applicant asset limit:</strong> $2,000 base, plus up to $8,000 of excluded savings.</li>
<li><strong>Community spouse asset allowance:</strong> up to $162,660 (a ceiling; Maine's chart states no minimum).</li>
<li><strong>Nursing facility income limit:</strong> $2,982 a month (300% of the SSI federal benefit rate), with a medically needy spend-down route above it.</li>
<li><strong>Community spouse income standard:</strong> $2,705 a month (effective July 1, 2026) up to a $4,066.50 maximum.</li>
<li><strong>Personal needs allowance:</strong> $40 a month for a nursing facility resident.</li>
<li><strong>Look-back:</strong> 60 months. <strong>Penalty divisor:</strong> $13,339 a month (2026).</li>
<li><strong>Median nursing home cost (CareScout 2025):</strong> $13,976 a month semi-private; $14,904 private.</li>
</ul></section>

<h2>Countable vs. exempt assets in Maine</h2>
<p>MaineCare looks at "countable" resources. Many families are surprised that not everything they own counts.</p>
<h3>Usually countable</h3>
<ul><li>Checking and savings accounts, certificates of deposit, and money market accounts</li><li>Stocks, bonds, and mutual funds</li><li>Additional real estate beyond the primary home</li><li>Additional vehicles, depending on use</li><li>The cash value of some life insurance policies</li></ul>
<h3>Often exempt (not counted), subject to conditions</h3>
<ul><li><strong>The primary residence</strong>, during the resident's lifetime, up to a home equity limit. MaineCare's filed rule references $750,000, while 2026 federal limits are higher; ask OFI which figure applies. The cap does not apply while a spouse, or a dependent or disabled child, lawfully lives in the home.</li><li><strong>One vehicle</strong> used for household transportation.</li><li><strong>Household goods</strong> and personal belongings.</li><li><strong>Irrevocable prepaid burial contracts</strong>, up to the statewide average burial cost listed as $18,985 in Maine's 2026 guidelines.</li></ul>

<h2>Spousal protections for married couples in Maine</h2>
<p>When one spouse enters a nursing home and the other stays at home, federal "spousal impoverishment" rules protect the at-home (community) spouse.</p>
<p><strong>Assets.</strong> Maine totals the couple's countable assets and lets the community spouse keep them up to the Community Spouse Asset Allowance, <strong>$162,660 in Maine's 2026 guidelines</strong>. Unlike states that use a half-the-assets split, Maine applies this as a ceiling. For example, a couple with $100,000 in countable assets would keep the whole $100,000 for the at-home spouse, because it is under the ceiling. The institutionalized spouse's own allowance, including Maine's savings exclusion, is applied separately.</p>
<p><strong>Income.</strong> A Monthly Maintenance Needs Allowance (MMNA) can allow income to shift from the nursing home spouse to the at-home spouse if the at-home spouse's own income is low. For 2026 the federal standards run from $2,705 a month (effective July 1, 2026) to a maximum of $4,066.50, depending on shelter costs.</p>
<p>Learn more in our <a href="${p}married-couple-asset-protection/">married couple asset protection guide</a>.</p>

<h2>Income rules and the medically needy spend-down</h2>
<p>For nursing facility coverage, MaineCare's income limit is $2,982 a month in 2026. Income over that limit does not automatically disqualify an applicant: under the medically needy deductible, countable income is compared with a Protected Income Level ($315 a month for one person, $341 for two), and the applicant meets the deductible by incurring medical costs. Once approved, most of the resident's income, after the personal needs allowance and any spousal allocation, goes toward the cost of care.</p>

<h2>The 60-month look-back and penalty period</h2>
<p>Maine reviews gifts and transfers for less than fair market value made in the 60 months before a long-term care application. A transfer inside that window can create a penalty period during which MaineCare will not pay for nursing home care. The penalty is roughly the transferred amount divided by Maine's penalty divisor, the average nursing facility private rate of <strong>$13,339 a month for 2026</strong>. For illustration, a $66,695 gift would equal about five months of ineligibility. Exceptions exist, and the penalty start date matters, so get advice before transferring anything.</p>

<h2>Nursing home costs in Maine</h2>
<p>According to the CareScout 2025 Cost of Care Survey, the median cost of a semi-private nursing home room in Maine is about <strong>$13,976 a month</strong> ($14,904 for a private room), well above the national median. At that pace, a family's savings can be spent down quickly, which is why early, informed planning matters.</p>

<h2>Estate recovery in Maine</h2>
<p>After a MaineCare member who received long-term care dies, MaineCare may seek repayment from the estate. Hardship waivers and a care-given exemption may apply in some cases. An elder-law attorney can explain how this applies to a family home.</p>

${ctaBand(p)}
${faqHtml(meFaqs)}
<h2>Sources</h2>
${srcME}
`
};

export const newHampshire = {
  path: "/new-hampshire-medicaid-planning/",
  nav: "NH guide",
  title: "New Hampshire Medicaid Nursing Home Planning (2026): Asset Limits, CSRA & Costs",
  description: "2026 New Hampshire Medicaid nursing home rules: $2,500 asset limit with disregard to $7,500, CSRA $32,532 to $162,660, income cap and medically needy route, penalty divisor, and NH costs.",
  h1: "New Hampshire Medicaid nursing home planning: 2026 guide",
  faqs: nhFaqs,
  body: (p) => `
<p class="eyebrow">New Hampshire state guide</p>
<h1>New Hampshire Medicaid nursing home planning: 2026 guide</h1>
<p class="lede">New Hampshire Medicaid, administered by the New Hampshire Department of Health and Human Services (DHHS), can pay for long-term nursing facility care for residents who meet medical and financial rules. Here are the main 2026 rules for Granite State families.</p>
<p class="meta">${VERIFIED}</p>

<section class="keyfacts"><h2>New Hampshire 2026 key figures</h2>
<ul>
<li><strong>Single applicant resource limit:</strong> $2,500, with resources between $2,500 and $7,500 disregarded for nursing home applicants age 18 or older.</li>
<li><strong>Community spouse protected resource amount:</strong> greatest of half the countable resources or $32,532 minimum, up to $162,660 maximum.</li>
<li><strong>Income cap:</strong> $2,982 a month; medically needy route above the cap.</li>
<li><strong>Community spouse income standard:</strong> starts at $2,705 a month, plus shelter costs above $812, up to $4,067.</li>
<li><strong>Personal needs allowance:</strong> $93 a month.</li>
<li><strong>Look-back:</strong> 60 months. <strong>Penalty divisor:</strong> $423.82 a day (about $12,892.60 a month), from July 1, 2026.</li>
<li><strong>Home equity limit:</strong> $752,000 (2026).</li>
<li><strong>Median nursing home cost (CareScout 2025):</strong> $12,243 a month semi-private; $13,444 private.</li>
</ul></section>

<h2>Countable vs. exempt assets in New Hampshire</h2>
<h3>Usually countable</h3>
<ul><li>Bank accounts, CDs, and investment accounts</li><li>Additional real estate</li><li>Cash value of certain life insurance</li><li>Extra vehicles, depending on use</li></ul>
<h3>Often exempt, subject to conditions</h3>
<ul><li>The primary residence, up to the home equity limit ($752,000 in 2026), and generally while a spouse lives there</li><li>One vehicle</li><li>Household goods and personal belongings</li><li>Certain burial funds and prepaid funeral arrangements</li></ul>

<h2>Spousal protections for married couples in New Hampshire</h2>
<p><strong>Assets.</strong> New Hampshire calculates a "protected resource amount" for the community spouse. Under the Medical Assistance Manual, it is the highest of: half of the couple's combined countable resources as of the date of institutionalization, up to $162,660; the minimum standard of $32,532; an amount transferred under a court support order; or an amount set by the Administrative Appeals Unit. So a couple with $100,000 in countable resources would generally protect about $50,000 for the at-home spouse, while a couple with $50,000 would protect the $32,532 minimum.</p>
<p><strong>Income.</strong> For 2026, New Hampshire starts from a community spouse income standard of $2,705 a month and adds shelter costs above $812 a month, up to a cap of $4,067 (a higher amount may be set by an appeals officer or court order).</p>
<p>See our <a href="${p}married-couple-asset-protection/">married couple asset protection guide</a> for how these protections work in practice.</p>

<h2>Income cap, medically needy route, and Miller Trusts</h2>
<p>New Hampshire applies a <strong>$2,982 monthly income cap</strong> for nursing facility coverage in 2026. Unlike strict income-cap states where applicants over the cap must use a qualified income trust (often called a Miller Trust), New Hampshire also has a <strong>medically needy</strong> route: above the cap, a resident can qualify as medically needy when net income is at or below the monthly Medicaid nursing facility rate. For that reason, a Miller Trust is generally not required in New Hampshire. Because sources describe both routes, confirm how DHHS would treat your situation.</p>

<h2>The 60-month look-back and penalty period</h2>
<p>New Hampshire reviews gifts and transfers for less than fair market value in the 60 months before a long-term care application. The penalty period is calculated using the statewide average private pay rate: <strong>$423.82 a day, or about $12,892.60 a month</strong>, effective July 1, 2026. For illustration, a $42,382 gift divided by $423.82 equals about 100 days of ineligibility. Exceptions and hardship rules can apply.</p>

<h2>Nursing home costs in New Hampshire</h2>
<p>The CareScout 2025 Cost of Care Survey puts the median cost of a semi-private nursing home room in New Hampshire at about <strong>$12,243 a month</strong> ($13,444 private). Families often face these costs during a sudden hospital discharge, which makes understanding the rules early especially valuable.</p>

${ctaBand(p)}
${faqHtml(nhFaqs)}
<h2>Sources</h2>
${srcNH}
`
};
