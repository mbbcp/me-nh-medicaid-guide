
import { VERIFIED, faqHtml, ctaBand } from "./common.mjs";

const checklistFaqs = [
  { q: "Should an adult child sign a nursing home admission agreement?", a: "Be careful. Some admission agreements ask a family member to sign as a 'responsible party' and may include language that makes the signer personally responsible for payment. Ask for time to review, request a copy, and consider having an elder-law attorney review it before signing. Federal rules generally prohibit requiring a third party to guarantee payment as a condition of admission for a Medicaid resident." },
  { q: "Should we give money to the children before applying for Medicaid?", a: "Usually not without advice. Gifts within the 60-month look-back can create a penalty period during which Medicaid will not pay for nursing home care. Speak with a qualified elder-law attorney before transferring money or property." },
  { q: "How long does Medicare pay for a nursing home stay?", a: "Medicare may cover skilled nursing facility care for up to 100 days per benefit period after a qualifying hospital stay, with daily coinsurance starting on day 21 in many cases. It generally does not cover long-term custodial care." }
];

export const checklist = {
  path: "/emergency-nursing-home-checklist/",
  nav: "72-hour checklist",
  title: "Emergency Nursing Home Checklist: First 72 Hours After Hospital Discharge (Maine & NH)",
  description: "A calm, step-by-step 72-hour checklist for Maine and New Hampshire families facing a hospital discharge to a nursing home, including what not to sign or spend down before getting advice.",
  h1: "Emergency nursing home checklist: the first 72 hours",
  faqs: checklistFaqs,
  body: (p) => `
<p class="eyebrow">Crisis checklist</p>
<h1>Emergency nursing home checklist: the first 72 hours</h1>
<p class="lede">When a spouse or parent is being discharged from a hospital to a nursing home, there is a lot to handle at once. This checklist is meant to help you slow down, gather what you need, and avoid rushed decisions that can be hard to undo.</p>
<p class="meta">${VERIFIED}</p>

<div class="callout"><span class="callout-title">If someone is in immediate medical danger, call 911.</span><p>This checklist is about paperwork and planning, not medical decisions. Follow the care team's medical guidance.</p></div>

<h2>Step by step</h2>
<ol class="steps">
<li><strong>Ask about the discharge plan in writing.</strong> Ask the hospital discharge planner or case manager: Is the recommended care skilled (short-term rehabilitation) or custodial (long-term)? Which facilities are options? What is the expected discharge date?</li>
<li><strong>Ask whether Medicare will cover any of the stay.</strong> Medicare may cover skilled care for a limited time after a qualifying hospital stay. Ask how coverage was determined and how to appeal if coverage is denied.</li>
<li><strong>Find existing legal documents.</strong> Look for a durable power of attorney, health care power of attorney or advance directive, living will, and any trust documents. These determine who can act for your loved one.</li>
<li><strong>Request copies of the admission agreement before signing.</strong> Read who is financially responsible. If you are asked to personally guarantee payment, ask questions and consider legal review first.</li>
<li><strong>Make a list of assets and income.</strong> Include bank and investment accounts, retirement accounts, real estate, vehicles, life insurance, long-term care insurance, Social Security, pensions, and annuities. Note whose name is on each.</li>
<li><strong>Gather records for the last five years.</strong> Medicaid reviews 60 months of financial history. Keep statements showing any large withdrawals, gifts, or property transfers.</li>
<li><strong>Ask about a resource assessment for married couples.</strong> When one spouse enters a nursing facility, an assessment of the couple's resources can establish a "snapshot" date used for spousal protections. Ask the state agency how to request one.</li>
<li><strong>Talk to a qualified professional before moving money.</strong> An elder-law attorney experienced in MaineCare or New Hampshire Medicaid can explain options that fit your situation. See <a href="${p}how-to-find-a-medicaid-planner/">how to find a Medicaid planner</a>.</li>
<li><strong>Apply when ready, with complete documentation.</strong> In Maine, applications go through the Office for Family Independence; in New Hampshire, through DHHS. Incomplete applications can delay decisions.</li>
<li><strong>Keep notes.</strong> Write down names, dates, and what each person told you.</li>
</ol>

<h2>What not to do before talking to a qualified planner or attorney</h2>
<ul class="dont">
<li><strong>Don't give away money or property</strong>, including to children, without advice. Gifts can trigger penalty periods.</li>
<li><strong>Don't add a child's name to a deed or bank account</strong> without understanding the Medicaid, tax, and creditor consequences.</li>
<li><strong>Don't sign as a personal guarantor</strong> of nursing home bills without reviewing the agreement.</li>
<li><strong>Don't "spend down" on impulse</strong> purchases or prepaying years of expenses without checking whether the spending is treated as an exempt purchase or a transfer.</li>
<li><strong>Don't buy a financial product</strong> from someone who pressures you to decide the same day. Legitimate planning allows time for questions.</li>
<li><strong>Don't assume it's too late.</strong> Options may still exist after admission; ask a professional.</li>
</ul>

<h2>Documents to gather</h2>
<ul>
<li>Photo ID, Social Security card, Medicare and insurance cards</li>
<li>Power of attorney and health care directive</li>
<li>Bank, investment, and retirement statements (up to 60 months)</li>
<li>Deeds, mortgage statements, and property tax bills</li>
<li>Life insurance and long-term care insurance policies</li>
<li>Income statements: Social Security award letter, pension statements</li>
<li>Burial or funeral contracts</li>
<li>Marriage certificate, if married</li>
</ul>

${ctaBand(p)}
${faqHtml(checklistFaqs)}
`
};

const marriedFaqs = [
  { q: "What is the community spouse resource allowance?", a: "It is the amount of a married couple's countable assets that the spouse living at home may keep when the other spouse needs long-term nursing home Medicaid. In 2026 the federal maximum is $162,660. Maine lets the at-home spouse keep countable assets up to $162,660, while New Hampshire protects the greater of half the resources or $32,532, up to $162,660." },
  { q: "What is a Medicaid-compliant annuity?", a: "It is a type of annuity that meets federal Medicaid rules: it must be irrevocable, non-assignable, actuarially sound, and pay equal payments, and it must name the state as a remainder beneficiary in the required position. It is sometimes discussed as a way to convert countable assets into an income stream for the at-home spouse. It is a financial product with costs and risks and should be evaluated with a qualified elder-law attorney and licensed professional." },
  { q: "Does the at-home spouse have to spend down savings?", a: "Not necessarily to the single-applicant limit. Spousal impoverishment rules are designed to prevent the at-home spouse from being left without resources. The exact protected amount depends on the state and the couple's circumstances." }
];

export const married = {
  path: "/married-couple-asset-protection/",
  nav: "Married couples",
  title: "Married Couple Medicaid Asset Protection in Maine & New Hampshire (2026)",
  description: "How community spouse protections work when one spouse enters a nursing home in Maine or New Hampshire: CSRA, income allowances, snapshot dates, and how Medicaid-compliant annuities work.",
  h1: "Married couple asset protection when one spouse needs nursing home care",
  faqs: marriedFaqs,
  body: (p) => `
<p class="eyebrow">For spouses</p>
<h1>Married couple asset protection when one spouse needs nursing home care</h1>
<p class="lede">When one spouse needs long-term nursing home care, the spouse who remains at home (the "community spouse") may worry about losing the couple's savings. Federal spousal impoverishment rules exist to prevent that, and Maine and New Hampshire apply them in different ways.</p>
<p class="meta">${VERIFIED}</p>

<h2>How spousal protections work</h2>
<ol class="steps">
<li><strong>A snapshot is taken.</strong> The couple's countable resources are assessed as of a specific date, often the first day of the month of institutionalization or application. Ask the state agency how the snapshot date is set.</li>
<li><strong>The community spouse resource allowance is calculated.</strong> This is the protected amount for the at-home spouse.</li>
<li><strong>The nursing home spouse's own allowance is applied.</strong> The spouse in care may keep a small amount of countable assets.</li>
<li><strong>Anything above the protected amounts is considered excess</strong> that generally must be addressed before eligibility.</li>
<li><strong>Income rules are applied separately</strong>, including a possible income allowance for the at-home spouse.</li>
</ol>

<h2>Maine vs. New Hampshire: how much the at-home spouse can keep (2026)</h2>
<div class="table-scroll"><table>
<caption>Community spouse resource rules, 2026</caption>
<thead><tr><th scope="col"></th><th scope="col">Maine</th><th scope="col">New Hampshire</th></tr></thead>
<tbody>
<tr><th scope="row">Method</th><td>Ceiling: at-home spouse keeps countable assets up to the allowance</td><td>Half-the-assets rule with a minimum and maximum</td></tr>
<tr><th scope="row">Minimum</th><td>No minimum stated in Maine's chart</td><td>$32,532</td></tr>
<tr><th scope="row">Maximum</th><td>$162,660</td><td>$162,660</td></tr>
<tr><th scope="row">Example: $100,000 countable</th><td>About $100,000 protected</td><td>About $50,000 protected</td></tr>
<tr><th scope="row">Example: $50,000 countable</th><td>About $50,000 protected</td><td>About $32,532 protected</td></tr>
<tr><th scope="row">Example: $400,000 countable</th><td>$162,660 protected</td><td>$162,660 protected</td></tr>
</tbody></table></div>
<p>Examples are simplified illustrations that ignore exempt assets and individual circumstances. Try your own numbers in the <a href="${p}spend-down-calculator/">spend-down estimator</a>.</p>

<h2>Income protections: the Monthly Maintenance Needs Allowance</h2>
<p>If the at-home spouse has limited income, some of the nursing home spouse's income may be allocated to the at-home spouse. For 2026, the federal minimum monthly maintenance needs standard is $2,705 (effective July 1, 2026), and the maximum is $4,066.50 ($4,067 in New Hampshire's published figure). Shelter costs can increase the allowance up to the maximum.</p>

<h2>Community spouse spend-down: what families usually mean</h2>
<p>"Spend-down" means reducing countable assets to meet Medicaid limits. For married couples, the goal is usually not to spend everything, but to use excess assets in ways the rules allow while protecting the at-home spouse. Commonly discussed approaches, all of which need professional review, include:</p>
<ul>
<li>Paying off debt, such as a mortgage or car loan</li>
<li>Making repairs or improvements to the home the community spouse lives in</li>
<li>Replacing a vehicle or buying needed household items</li>
<li>Prepaying funeral and burial arrangements within allowed limits</li>
<li>Converting excess countable assets into an income stream for the community spouse, such as a Medicaid-compliant annuity</li>
</ul>

<h2>How Medicaid-compliant annuities work (educational overview)</h2>
<p>A Medicaid-compliant annuity is an insurance contract that converts a lump sum into a stream of payments. Under federal law (the Deficit Reduction Act of 2005), an annuity purchased on or after February 8, 2006 is treated as a transfer for less than fair market value unless it meets specific requirements. In general, it must:</p>
<ul>
<li>Be <strong>irrevocable and non-assignable</strong></li>
<li>Be <strong>actuarially sound</strong>, meaning payments are calculated to pay out over the annuitant's life expectancy</li>
<li>Provide payments in <strong>equal amounts</strong>, with no deferral and no balloon payment</li>
<li>Name the <strong>state as remainder beneficiary</strong> for at least the amount of Medicaid paid, in the position the rules require (for an annuity bought by or for the community spouse, the rules differ from those for the institutionalized spouse)</li>
</ul>
<p>In a married-couple crisis, planners sometimes discuss using excess countable assets to purchase a compliant annuity that pays income to the community spouse. Because the community spouse's income is generally not counted toward the nursing home spouse's eligibility, this can be one way of addressing excess assets. Whether it is appropriate depends on age, health, income, other resources, product terms, and state practice.</p>
<div class="callout"><span class="callout-title">Important</span><p>This is general educational information, not legal, tax, or financial advice, and not a recommendation or offer to buy any annuity or insurance product. Annuities have costs, surrender terms, and risks. Talk with a qualified elder-law attorney and, where appropriate, a properly licensed insurance professional before making a decision.</p></div>

${ctaBand(p)}
${faqHtml(marriedFaqs)}
`
};

const singleFaqs = [
  { q: "What is the 'half-a-loaf' strategy?", a: "It is an informal name for a crisis planning concept sometimes discussed for single applicants: part of the excess assets is gifted (creating a penalty period) and the remaining part is set aside, sometimes using a financial product, to pay privately for care during that penalty period. It is complex, depends on state rules, and carries significant risks if done incorrectly. It should only be considered with a qualified elder-law attorney." },
  { q: "Can a single person protect their home?", a: "The primary residence is often exempt during the person's lifetime up to a home equity limit, but it may be subject to estate recovery after death. Certain transfers, such as to a caregiver child who lived in the home and provided care for at least two years, may be exempt. Ask an elder-law attorney." },
  { q: "What is the asset limit for a single nursing home applicant?", a: "In Maine, $2,000 plus up to $8,000 of excluded savings. In New Hampshire, $2,500, with resources between $2,500 and $7,500 disregarded for nursing home applicants age 18 or older (2026 figures)." }
];

export const single = {
  path: "/single-applicant-crisis-planning/",
  nav: "Single applicants",
  title: "Single Applicant Nursing Home Medicaid Crisis Planning in Maine & New Hampshire",
  description: "Plain-English guide for families of a single, widowed, or divorced parent entering a nursing home in Maine or New Hampshire: asset limits, exempt assets, look-back, and the half-a-loaf concept.",
  h1: "Crisis planning for a single nursing home applicant",
  faqs: singleFaqs,
  body: (p) => `
<p class="eyebrow">For adult children</p>
<h1>Crisis planning for a single nursing home applicant</h1>
<p class="lede">If your parent is single, widowed, or divorced and needs nursing home care, there is no at-home spouse to protect. That makes the rules stricter, but there are still lawful ways to handle the situation carefully.</p>
<p class="meta">${VERIFIED}</p>

<h2>Asset limits for single applicants (2026)</h2>
<div class="table-scroll"><table>
<thead><tr><th scope="col">State</th><th scope="col">Countable asset limit</th><th scope="col">Notes</th></tr></thead>
<tbody>
<tr><th scope="row">Maine</th><td>$2,000 base</td><td>Plus up to $8,000 of excluded savings</td></tr>
<tr><th scope="row">New Hampshire</th><td>$2,500</td><td>Resources between $2,500 and $7,500 disregarded for nursing home applicants 18+</td></tr>
</tbody></table></div>

<h2>Start with exempt assets</h2>
<p>Before assuming everything must be spent, identify assets that may not count: the primary residence (within equity limits), one vehicle, household goods, and certain burial arrangements. A parent who hopes to return home may be able to keep the home during their lifetime, though estate recovery may apply later.</p>

<h2>Spending down appropriately</h2>
<p>Reducing countable assets by paying for the applicant's own needs is generally different from giving assets away. Examples families discuss with professionals include paying debts, home repairs, personal care items, medical equipment, and prepaid funeral arrangements. Keep receipts and records.</p>

<h2>The "half-a-loaf" concept</h2>
<p>The "half-a-loaf" approach is a crisis planning concept sometimes discussed when a single person enters a nursing home with assets above the limit and no spouse to protect. In simplified terms:</p>
<ol>
<li>A portion of excess assets is transferred (gifted), which creates a Medicaid penalty period based on the state's penalty divisor.</li>
<li>The remaining portion is kept and used to pay privately for care during the penalty period, sometimes through an income-producing arrangement.</li>
<li>If the amounts and timing line up, the penalty period may end around when the remaining funds are used.</li>
</ol>
<div class="callout"><span class="callout-title">Risks to understand</span><p>Penalty start dates, how transfers are valued, state rules, and changes in care costs can all affect the outcome. Mistakes can leave a gap where neither private funds nor Medicaid covers care. This concept is described here for education only and should be evaluated by a qualified elder-law attorney.</p></div>
<p>For reference, the 2026 penalty divisors are about <strong>$13,339 a month in Maine</strong> and <strong>$423.82 a day (about $12,892.60 a month) in New Hampshire</strong>.</p>

<h2>Other protections for single applicants</h2>
<ul>
<li><strong>Caregiver child exception:</strong> transferring a home to an adult child who lived there for at least two years before institutionalization and provided care that delayed nursing home placement may be exempt.</li>
<li><strong>Sibling exception:</strong> transfers to a sibling with an equity interest who lived in the home for at least one year may be exempt.</li>
<li><strong>Disabled child transfers:</strong> transfers to or for the sole benefit of a disabled child may be exempt.</li>
<li><strong>Undue hardship waivers:</strong> may be available in limited circumstances.</li>
</ul>

${ctaBand(p)}
${faqHtml(singleFaqs)}
`
};

const plannerFaqs = [
  { q: "Should I hire an elder-law attorney or a Medicaid planner?", a: "It depends on your needs. An elder-law attorney can give legal advice, draft legal documents, represent you in appeals, and handle estate and trust matters. A licensed insurance professional may be involved when an insurance-based product is part of a plan, and must be licensed in the state. Many families start with an elder-law attorney for legal advice." },
  { q: "How can I check if an attorney is licensed?", a: "Check the state bar. In Maine, the Maine Board of Overseers of the Bar; in New Hampshire, the New Hampshire Bar Association. Ask whether the attorney focuses on elder law and Medicaid planning." },
  { q: "How can I check an insurance agent's license?", a: "Use your state insurance department's license lookup: the Maine Bureau of Insurance or the New Hampshire Insurance Department. Confirm the license is active and covers the type of product discussed." },
  { q: "What are warning signs of a bad planner?", a: "Pressure to sign the same day, promises of guaranteed results, advice to hide assets, refusal to explain fees in writing, or recommending a product before reviewing your full situation." }
];

export const planner = {
  path: "/how-to-find-a-medicaid-planner/",
  nav: "Find a planner",
  title: "How to Find a Medicaid Planner in Maine or New Hampshire: Elder-Law Attorney vs. Licensed Specialist",
  description: "A transparent guide to vetting elder-law attorneys and licensed Medicaid annuity specialists in Maine and New Hampshire, with license lookups, questions to ask, and red flags.",
  h1: "How to find a qualified Medicaid planner in Maine or New Hampshire",
  faqs: plannerFaqs,
  body: (p) => `
<p class="eyebrow">Choosing help</p>
<h1>How to find a qualified Medicaid planner in Maine or New Hampshire</h1>
<p class="lede">"Medicaid planner" is not a single licensed profession. People who help families with nursing home Medicaid usually fall into two groups: elder-law attorneys and licensed insurance or financial professionals. Knowing the difference helps you choose the right help and avoid costly mistakes.</p>

<h2>Elder-law attorneys</h2>
<p>Elder-law attorneys are lawyers who focus on issues affecting older adults, including Medicaid eligibility, powers of attorney, trusts, guardianship, and estate recovery. Only a licensed attorney can give legal advice.</p>
<ul>
<li><strong>Verify licensure:</strong> Maine Board of Overseers of the Bar (<a href="https://www.mebaroverseers.org/" rel="noopener">mebaroverseers.org</a>) and the New Hampshire Bar Association (<a href="https://www.nhbar.org/" rel="noopener">nhbar.org</a>).</li>
<li><strong>Look for focus:</strong> ask what share of their practice involves long-term care Medicaid.</li>
<li><strong>Optional credential:</strong> some attorneys are Certified Elder Law Attorneys (CELA) through the National Elder Law Foundation.</li>
<li><strong>Professional groups:</strong> the National Academy of Elder Law Attorneys (NAELA) offers a directory.</li>
</ul>

<h2>Licensed Medicaid annuity specialists</h2>
<p>Some insurance professionals focus on long-term care funding and Medicaid-compliant annuities. They may work alongside elder-law attorneys. They must hold an active insurance license in the state where the product is sold, and they cannot give legal advice.</p>
<ul>
<li><strong>Verify licensure:</strong> Maine Bureau of Insurance (<a href="https://www.maine.gov/pfr/insurance/" rel="noopener">maine.gov/pfr/insurance</a>) and New Hampshire Insurance Department (<a href="https://www.nh.gov/insurance/" rel="noopener">nh.gov/insurance</a>).</li>
<li><strong>Ask about compensation:</strong> insurance professionals are often paid commissions by product companies. Ask how they are paid.</li>
<li><strong>Ask whether an elder-law attorney reviews the plan.</strong></li>
</ul>

<h2>Comparison</h2>
<div class="table-scroll"><table>
<thead><tr><th scope="col"></th><th scope="col">Elder-law attorney</th><th scope="col">Licensed insurance specialist</th></tr></thead>
<tbody>
<tr><th scope="row">Can give legal advice</th><td>Yes</td><td>No</td></tr>
<tr><th scope="row">Can draft powers of attorney, trusts</th><td>Yes</td><td>No</td></tr>
<tr><th scope="row">Can sell insurance products</th><td>Only if separately licensed</td><td>Yes, if licensed</td></tr>
<tr><th scope="row">Can represent you in a Medicaid appeal</th><td>Yes</td><td>Generally no</td></tr>
<tr><th scope="row">Typical payment</th><td>Fees, often flat or hourly</td><td>Often commissions from product companies</td></tr>
</tbody></table></div>

<h2>Questions to ask any planner</h2>
<ol>
<li>How many MaineCare or New Hampshire Medicaid nursing home cases have you handled in the past year?</li>
<li>Are you a licensed attorney or a licensed insurance agent in this state? What is your license number?</li>
<li>What are your fees, and will I get them in writing?</li>
<li>How are you compensated if a financial product is part of the plan?</li>
<li>What are the risks of the approach you suggest, including penalty periods and estate recovery?</li>
<li>Will you put the plan in writing?</li>
<li>Who will handle the Medicaid application and any follow-up requests from the state?</li>
</ol>

<h2>Red flags</h2>
<ul class="dont">
<li>Pressure to decide or sign immediately</li>
<li>Suggestions to hide assets or backdate documents</li>
<li>Guarantees of Medicaid approval</li>
<li>Unclear fees or compensation</li>
<li>Recommending a product before reviewing your complete financial and family situation</li>
</ul>

<h2>Free and low-cost resources</h2>
<ul>
<li>Your local Area Agency on Aging (Maine has five Area Agencies on Aging; New Hampshire has Aging and Disability Resource Centers through ServiceLink)</li>
<li>Maine Legal Services for the Elderly and 603 Legal Aid in New Hampshire, for eligible older adults</li>
<li>State bar lawyer referral services</li>
</ul>

${ctaBand(p)}
${faqHtml(plannerFaqs)}
`
};
