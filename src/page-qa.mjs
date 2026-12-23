import { F, VERIFIED, VERIFIED_LABEL, faqHtml, leadForm, link, uplBox, qaLinksHtml } from "./common.mjs";

const stateLinks = (p) => `<ul><li><a href="${link(p, "/maine/")}">Maine (MaineCare) 2026 nursing home Medicaid guide</a></li><li><a href="${link(p, "/new-hampshire/")}">New Hampshire 2026 nursing home Medicaid guide</a></li><li><a href="${link(p, "/vermont/")}">Vermont (Choices for Care) 2026 long-term care Medicaid guide</a></li><li><a href="${link(p, "/spend-down-calculator/")}">60-second Crisis Asset Protection Estimator</a></li></ul>`;

const table = (caption, rows) => `<div class="table-scroll"><table>
<caption>${caption} (last verified ${VERIFIED_LABEL})</caption>
<thead><tr><th scope="col">2026 rule</th><th scope="col">Maine (MaineCare)</th><th scope="col">New Hampshire</th><th scope="col">Vermont (Choices for Care)</th></tr></thead>
<tbody>
${rows.map(([label, fn]) => `<tr><th scope="row">${label}</th>${["ME", "NH", "VT"].map((c) => `<td>${fn(F[c], c)}</td>`).join("")}</tr>`).join("\n")}
</tbody></table></div>`;

const reviewForm = (p, magnet, title) => leadForm(p, {
  id: "specialist-review",
  state: "",
  magnet,
  title,
  intro: "Tell us your state and situation. You'll see your state's 2026 crisis checklist summary right away. If you check the optional introduction box, we can match you with a licensed elder-law attorney or licensed long-term care planning specialist in your state for a free review. There is no charge from this site and no obligation.",
  button: "Request my free specialist review"
});

function qaPage(cfg) {
  return {
    path: cfg.path,
    nav: cfg.nav,
    title: cfg.title,
    description: cfg.description,
    h1: cfg.h1,
    faqs: cfg.faqs,
    body: (p) => `
<nav class="crumbs" aria-label="Breadcrumb"><a href="${link(p, "/")}">Home</a> &rsaquo; <span>${cfg.nav}</span></nav>
<section class="hero">
<p class="eyebrow">Crisis Q&amp;A &middot; Maine &middot; New Hampshire &middot; Vermont &middot; 2026</p>
<h1>${cfg.h1}</h1>
<p class="answer"><strong>Short answer:</strong> ${cfg.answer}</p>
<div class="cta-row"><a class="btn btn-primary" href="${link(p, "/spend-down-calculator/")}">Run the 60-second Crisis Estimator</a><a class="btn btn-secondary" href="#specialist-review">Request a free specialist review</a></div>
<p class="meta">${VERIFIED}</p>
</section>
${uplBox(p)}
${cfg.content(p)}
${reviewForm(p, cfg.magnet, cfg.formTitle)}
${faqHtml(cfg.faqs)}
<h2>State guides and estimator</h2>
${stateLinks(p)}
${qaLinksHtml(p, cfg.path)}
<h2>Sources</h2>
<p>Figures on this page come from the official state publications listed on our <a href="${link(p, "/methodology/")}">methodology and sources page</a>. Worked examples are illustrations only.</p>
`
  };
}
const married = qaPage({
  path: "/nursing-home-medicaid-married-couple-asset-protection/",
  nav: "Married couple asset protection",
  magnet: "home-crisis-guide",
  title: "Nursing Home Medicaid for Married Couples: 2026 Asset Protection in Maine, NH & Vermont",
  description: "2026 crisis guide for married couples when one spouse enters a nursing home in Maine, New Hampshire, or Vermont: community spouse resource allowance (CSRA), income allowance, and crisis options.",
  h1: "Nursing home Medicaid for a married couple: 2026 asset protection in Maine, New Hampshire &amp; Vermont",
  formTitle: "Request a free married-couple crisis review",
  answer: "When one spouse enters a nursing home, Medicaid looks at the couple's countable assets together, but the at-home (community) spouse can keep a protected amount called the community spouse resource allowance (CSRA). In 2026 the federal maximum is $162,660. Maine and Vermont let the at-home spouse keep countable assets up to $162,660, while New Hampshire protects the greatest of half the couple's countable resources or $32,532, up to $162,660. Options can still exist after admission, so a crisis review with a licensed professional is often worthwhile before assets are spent down.",
  content: (p) => `
<h2 id="csra-2026">2026 community spouse protections: Maine, New Hampshire &amp; Vermont</h2>
${table("Community spouse protections for married couples", [
  ["Community spouse resource allowance (CSRA)", (s) => s.csra],
  ["Community spouse monthly income allowance (MMNA)", (s) => s.mmna],
  ["Nursing home spouse's resource limit", (s) => s.individualLimit],
  ["Home equity limit", (s) => s.homeEquity],
  ["Transfer penalty divisor", (s) => s.penaltyDivisor],
  ["Median semi-private nursing home cost (CareScout 2025)", (s) => s.semiPrivate + " a month"]
])}

<h2 id="how-csra-works">How the CSRA works when a spouse enters a nursing home</h2>
<ol>
<li><strong>Assets are counted together.</strong> For a married couple, Medicaid generally counts the countable assets of both spouses, no matter whose name is on the account.</li>
<li><strong>A snapshot is taken.</strong> States generally assess the couple's countable resources as of the start of a continuous period of institutional care. Ask the state agency about a resource assessment for married couples.</li>
<li><strong>The at-home spouse keeps the CSRA.</strong> The community spouse's protected share is calculated under that state's rule (see the table above).</li>
<li><strong>The nursing home spouse's share is tested against the individual limit.</strong> Anything above the protected amounts is often called "excess" assets or the spend-down amount.</li>
<li><strong>Income is handled separately.</strong> The at-home spouse may receive an income allowance (MMNA) if their own income is below the standard, which is why the CSRA can sometimes be raised at a hearing.</li>
</ol>
<p>Some assets are generally not counted, such as the home while the at-home spouse lives there (subject to the home equity limit), one vehicle, and household goods. See <a href="${link(p, "/do-we-have-to-sell-our-house-for-medicaid-new-england/")}">do we have to sell our house for Medicaid?</a></p>

<h2 id="examples">Worked examples (illustrations only)</h2>
<ul>
<li><strong>New Hampshire:</strong> a couple with $100,000 in countable resources protects half, $50,000, for the at-home spouse. After the nursing home spouse's $2,500 limit, about $47,500 is above the protected amounts. With $40,000, half is $20,000, so the $32,532 minimum applies instead.</li>
<li><strong>Maine:</strong> a couple with $250,000 in countable assets, not counting the home where the at-home spouse lives, may keep up to $162,660 for the at-home spouse. In this illustration roughly $250,000 - $162,660 - $2,000 = $85,340 is above the protected amounts, before considering Maine's savings exclusion.</li>
<li><strong>Vermont:</strong> a couple with $220,000 in countable resources may keep up to $162,660 for the at-home spouse. After the applicant's $2,000 resource maximum, about $55,340 is above the protected amounts. A couple with $120,000 would generally be under the maximum, so the at-home spouse could keep all of it.</li>
</ul>

<h2 id="crisis-options">Crisis options married couples commonly ask about</h2>
<p>These are general educational descriptions, not recommendations. Whether any option fits depends on the facts and on state rules, and should be reviewed by a licensed elder-law attorney or licensed specialist in your state.</p>
<ul>
<li><strong>Spending on exempt items or debts:</strong> paying for care, paying off debts, or buying permitted exempt items can reduce countable assets.</li>
<li><strong>A Medicaid-compliant annuity:</strong> in some married-couple crises, excess countable assets are converted into an income stream for the at-home spouse through an immediate annuity that meets federal and state rules, including naming the state as remainder beneficiary. See <a href="${link(p, "/medicaid-compliant-annuity-crisis-planning-new-england/")}">how Medicaid-compliant annuities work</a>.</li>
<li><strong>Transfers between spouses:</strong> transfers between spouses are treated differently from gifts to children or others. Gifts to others within the 60-month look-back can create a penalty period.</li>
<li><strong>Requesting a higher CSRA:</strong> if the at-home spouse's income is too low, a hearing or court order may allow a larger protected amount.</li>
</ul>
<div class="callout"><span class="callout-title">Before moving money or signing anything</span><p>Don't give assets to children, change deeds, or sign the admission agreement as the "responsible party" before a licensed professional reviews the situation. Well-meant steps can create penalty periods or personal liability.</p></div>
`,
  faqs: [
    { q: "How much can the at-home spouse keep in 2026 when the other spouse goes into a nursing home?", a: "In 2026 the federal maximum community spouse resource allowance is $162,660. Maine and Vermont let the at-home spouse keep the couple's countable assets up to $162,660. New Hampshire protects the greatest of half the couple's countable resources or $32,532, up to $162,660, and a court or appeal can set more." },
    { q: "Are both spouses' assets counted for nursing home Medicaid?", a: "Generally yes. For a married couple, Medicaid looks at the countable assets of both spouses together, regardless of whose name is on the account, and then applies the community spouse protections." },
    { q: "Is it too late to protect assets after my spouse is already in a nursing home?", a: "Often not. Some lawful options can still exist after admission, which is called crisis planning. Because mistakes can cause penalty periods, families should have a licensed elder-law attorney or licensed specialist in their state review the situation before moving money or property." },
    { q: "What is the community spouse monthly income allowance in 2026?", a: "Maine uses federal standards of $2,705 to $4,066.50 a month. New Hampshire uses a $2,705 base plus shelter costs above $812, up to $4,067 a month. Vermont uses a $2,707 standard income allocation up to a $4,066.50 maximum." },
    { q: "Does New England Medicaid Guide give legal advice to married couples?", a: "No. It provides free educational information and can match families who ask with a licensed elder-law attorney or licensed long-term care planning specialist in their state. It is not a law firm and does not give legal or financial advice." }
  ]
});
const house = qaPage({
  path: "/do-we-have-to-sell-our-house-for-medicaid-new-england/",
  nav: "Do we have to sell our house?",
  magnet: "home-crisis-guide",
  title: "Do We Have to Sell Our House for Medicaid? Maine, NH & Vermont Nursing Home Rules (2026)",
  description: "Plain-English 2026 answer for Maine, New Hampshire, and Vermont families: when the home is not counted for nursing home Medicaid, 2026 home equity limits, spouse protections, and estate recovery basics.",
  h1: "Do we have to sell our house for Medicaid in New England?",
  formTitle: "Request a free review of your home and nursing home situation",
  answer: "Usually not while care is needed. For nursing home Medicaid eligibility, the home is generally not counted as a resource while the at-home spouse lives there, and it is often not counted when the applicant intends to return home, as long as home equity is within the 2026 limit: $750,000 in Maine and $752,000 in New Hampshire and Vermont. Separately, after a Medicaid recipient dies, the state may seek repayment from the estate, which can include the home, although recovery is generally delayed while a surviving spouse is alive. Because a deed transfer can cause problems, don't sign the house over to anyone before a licensed elder-law attorney reviews it.",
  content: (p) => `
<h2 id="home-equity-2026">2026 home equity limits and related figures</h2>
${table("Home-related 2026 figures", [
  ["Home equity limit", (s) => s.homeEquity],
  ["Community spouse resource allowance (CSRA)", (s) => s.csraShort],
  ["Single applicant resource limit", (s) => s.individualLimit]
])}

<h2 id="eligibility">The home during eligibility: three common situations</h2>
<ul>
<li><strong>Married, at-home spouse lives in the home:</strong> the home is generally not counted as a resource while the community spouse lives there, so the couple usually does not have to sell it for the nursing home spouse to qualify.</li>
<li><strong>Single applicant who intends to return home:</strong> the home is often treated as exempt when the applicant intends to return, subject to the home equity limit. Intent rules are applied by each state agency.</li>
<li><strong>Home equity above the limit:</strong> if equity is above $750,000 (Maine) or $752,000 (New Hampshire and Vermont) and no spouse or qualifying dependent lives there, the excess equity can affect eligibility for nursing home coverage.</li>
</ul>

<h2 id="estate-recovery">Estate recovery basics</h2>
<p>Eligibility and estate recovery are different questions. A home that is not counted during eligibility can still be part of the estate after death. Under federal law, states must seek repayment of certain Medicaid long-term care costs from the estates of recipients who were 55 or older, and recovery is generally not made while a surviving spouse is alive or while a surviving child who is under 21, blind, or disabled is living. Each state runs its own recovery program and has hardship exceptions, so families should ask the state agency or a licensed elder-law attorney how recovery would apply to their situation.</p>

<h2 id="dont-transfer">Why families shouldn't sign the house over in a crisis</h2>
<p>Transferring the home to children or others for less than fair market value can be treated as a gift under the 60-month look-back and can cause a penalty period during which Medicaid will not pay for nursing home care. Some transfers, such as certain transfers to a spouse, are treated differently. Before changing a deed, adding a child to the title, or selling the home, get a review from an elder-law attorney licensed in your state.</p>
<div class="callout"><span class="callout-title">Worried about the house?</span><p>Run the <a href="${link(p, "/spend-down-calculator/")}">60-second Crisis Estimator</a> to see an illustration of countable assets, then request a free review from a licensed specialist in your state.</p></div>
`,
  faqs: [
    { q: "Do we have to sell our house if my spouse goes into a nursing home?", a: "Usually not for eligibility. The home is generally not counted as a resource while the at-home spouse lives there. Estate recovery after death is a separate issue, and recovery is generally delayed while a surviving spouse is alive." },
    { q: "What is the Medicaid home equity limit in Maine, New Hampshire, and Vermont in 2026?", a: "The 2026 home equity limit is $750,000 in Maine and $752,000 in New Hampshire and Vermont." },
    { q: "Can Medicaid take the house after my parent dies?", a: "States must seek repayment of certain Medicaid long-term care costs from the estates of recipients who were 55 or older. Recovery is generally not made while a surviving spouse is alive or a surviving child under 21, blind, or disabled is living, and hardship exceptions exist. Rules differ by state." },
    { q: "Should we put the house in the children's names to protect it?", a: "Transferring a home for less than fair market value can be treated as a gift under the 60-month look-back and cause a penalty period. Speak with an elder-law attorney licensed in your state before changing a deed." }
  ]
});

const annuity = qaPage({
  path: "/medicaid-compliant-annuity-crisis-planning-new-england/",
  nav: "Medicaid-compliant annuities",
  magnet: "home-crisis-guide",
  title: "Medicaid-Compliant Annuity in a Nursing Home Crisis: Maine, NH & Vermont (2026)",
  description: "Educational overview of how a DRA-compliant immediate annuity is used in married-couple nursing home crises in Maine, New Hampshire, and Vermont, including 2026 state remainder-beneficiary rules.",
  h1: "Medicaid-compliant annuities in a nursing home crisis: how they work in Maine, New Hampshire &amp; Vermont",
  formTitle: "Request a free review with a licensed specialist",
  answer: "A Medicaid-compliant annuity is an immediate annuity that meets the federal Deficit Reduction Act (DRA) rules that apply to annuities bought on or after February 8, 2006. In some married-couple nursing home crises, countable assets above the protected amounts are converted into a stream of payments, often for the at-home spouse, instead of remaining a countable lump sum. To avoid being treated as a transfer, the annuity generally must be irrevocable and non-assignable, actuarially sound, pay in equal amounts, and name the state Medicaid program as remainder beneficiary in the position the state requires. This page is educational only; it does not recommend or sell any annuity.",
  content: (p) => `
<h2 id="state-rules-2026">2026 state annuity rules: Maine, New Hampshire &amp; Vermont</h2>
${table("Annuity remainder-beneficiary rules", [
  ["Remainder-beneficiary rule", (s) => s.annuity],
  ["Community spouse resource allowance (CSRA)", (s) => s.csraShort],
  ["Transfer penalty divisor", (s) => s.penaltyDivisor]
])}

<h2 id="how-it-works">How a compliant immediate annuity works in a crisis</h2>
<ol>
<li><strong>Find the excess.</strong> For a married couple, the countable assets above the at-home spouse's CSRA and the nursing home spouse's limit are estimated. The <a href="${link(p, "/spend-down-calculator/")}">60-second Crisis Estimator</a> gives an illustration.</li>
<li><strong>Convert, don't give away.</strong> Instead of giving assets away (which can trigger a penalty), excess countable assets may be used to buy an immediate annuity that pays income, often to the at-home spouse.</li>
<li><strong>Meet the DRA conditions.</strong> Annuities bought on or after February 8, 2006 are reviewed under the DRA rules. Maine, for example, treats the purchase as a transfer unless the annuity is an IRA annuity, bought with IRA proceeds, or is irrevocable, non-assignable, actuarially sound, and pays equal amounts.</li>
<li><strong>Name the state correctly.</strong> Each state requires its Medicaid program to be named remainder beneficiary in a specific position (see the table). If the state is not named correctly, the purchase can be treated as a transfer for less than fair market value.</li>
<li><strong>Have it reviewed.</strong> A licensed elder-law attorney or a licensed insurance professional experienced with Medicaid-compliant annuities should review the contract terms and beneficiary designations before purchase.</li>
</ol>
<p>Single applicants are in a different position, and annuity strategies for them are fact-specific. Any annuity purchase has costs and trade-offs, including loss of access to the lump sum.</p>
<div class="callout"><span class="callout-title">Educational information only</span><p>New England Medicaid Guide does not sell, recommend, or solicit any annuity or insurance product and does not give legal, tax, financial, or insurance advice. Product questions should go to a licensed professional, and legal questions to an elder-law attorney licensed in your state.</p></div>
`,
  faqs: [
    { q: "What makes an annuity Medicaid-compliant?", a: "Generally, it must meet the Deficit Reduction Act rules for annuities bought on or after February 8, 2006, such as being irrevocable, non-assignable, actuarially sound, and paying equal amounts, and it must name the state Medicaid program as remainder beneficiary in the position the state requires." },
    { q: "Does a Medicaid annuity have to name the state as beneficiary in Maine, New Hampshire, and Vermont?", a: "Yes. Maine requires the State of Maine as remainder beneficiary in the first position, or second after the community spouse or a minor or disabled child. New Hampshire requires the State of New Hampshire as contingent or secondary beneficiary, or as primary beneficiary if a spouse, minor child, or disabled child exists but none is named primary. Vermont requires Vermont Medicaid as first remainder beneficiary, or secondary after the community spouse or a minor or disabled child." },
    { q: "Can a Medicaid-compliant annuity help after a spouse is already in a nursing home?", a: "In some married-couple crises, a compliant immediate annuity is discussed as a way to convert excess countable assets into income for the at-home spouse. Whether it fits depends on the facts and state rules, so it should be reviewed by a licensed elder-law attorney or licensed specialist before any purchase." },
    { q: "Does New England Medicaid Guide sell annuities?", a: "No. It is free educational information and a referral/matching service. It does not sell, recommend, or solicit annuities or insurance, and it is not a law firm." }
  ]
});
const checklist = qaPage({
  path: "/emergency-medicaid-spend-down-checklist/",
  nav: "Emergency spend-down checklist",
  magnet: "home-crisis-guide",
  title: "Emergency Medicaid Spend-Down Checklist After a Nursing Home Admission: ME, NH & VT (2026)",
  description: "Step-by-step 2026 triage checklist for Maine, New Hampshire, and Vermont families whose loved one just entered a nursing home: what not to sign, what to gather, 2026 limits, and how to get a free licensed specialist review.",
  h1: "Emergency Medicaid spend-down checklist: what to do when a loved one just entered a nursing home",
  formTitle: "Get your state's free 2026 crisis checklist and specialist review",
  answer: "In the first days after a nursing home admission in Maine, New Hampshire, or Vermont: don't sign the admission agreement as the financially \"responsible party\" and don't give away money or property; write down key dates; list every asset and income source of the person and their spouse; compare countable assets with the 2026 limits ($2,000 base plus up to $8,000 excluded savings in Maine, $2,500 with $2,500 to $7,500 disregarded in New Hampshire, and $2,000 in Vermont for a single applicant); ask about Medicare skilled-nursing coverage; and get a review from a licensed elder-law attorney or licensed specialist before moving assets.",
  content: (p) => `
<h2 id="triage">Step-by-step triage for the first days</h2>
<ol>
<li><strong>Pause before signing or transferring.</strong> Don't sign the admission agreement as the \"responsible party,\" and don't give money, a house, or a car to family members before getting advice.</li>
<li><strong>Write down the dates.</strong> Record the hospital admission date and the date nursing home care began. States review assets and transfers over the 60 months before a long-term care application.</li>
<li><strong>Ask about Medicare coverage.</strong> After a qualifying hospital stay, Medicare skilled-nursing coverage can cover part of the first days. Ask the facility or discharge planner.</li>
<li><strong>List every asset.</strong> Include bank and savings accounts, IRAs and retirement accounts, investments, real estate, vehicles, life insurance, and annuities, for both spouses if married.</li>
<li><strong>Separate exempt from countable assets.</strong> The home (often while a spouse lives there), one vehicle, and household goods are generally not counted. IRAs are treated differently by state.</li>
<li><strong>Compare with 2026 limits.</strong> Use the table below, or run the <a href="${link(p, "/spend-down-calculator/")}">60-second Crisis Estimator</a>.</li>
<li><strong>Check income.</strong> All three states use a $2,982 monthly nursing home income standard, and each has a medically needy route.</li>
<li><strong>Gather documents.</strong> ID, Medicare and insurance cards, power of attorney, bank and retirement statements, deeds, and records of any gifts.</li>
<li><strong>Get a licensed review before acting.</strong> Request a free review from a licensed elder-law attorney or licensed specialist in your state before moving money or buying any product.</li>
<li><strong>Apply through the state agency.</strong> Maine: Maine DHHS Office for Family Independence. New Hampshire: NH DHHS. Vermont: Department of Vermont Health Access / Choices for Care. Ask about a resource assessment for married couples.</li>
</ol>

<h2 id="limits-2026">2026 limits to check against</h2>
${table("Emergency spend-down reference figures", [
  ["Single applicant resource limit", (s) => s.individualLimit],
  ["Community spouse resource allowance (CSRA)", (s) => s.csraShort],
  ["Applicant income standard", (s) => s.incomeStandard],
  ["Transfer penalty divisor", (s) => s.penaltyDivisor],
  ["IRAs", (s) => s.ira],
  ["Median semi-private nursing home cost (CareScout 2025)", (s) => s.semiPrivate + " a month"]
])}
<p>For married couples, see <a href="${link(p, "/nursing-home-medicaid-married-couple-asset-protection/")}">married couple asset protection</a>. You can also request the printable <a href="${link(p, "/crisis-checklist/")}">free state crisis checklists</a>.</p>
`,
  faqs: [
    { q: "What should I do first when a parent is admitted to a nursing home?", a: "Don't sign as the financially responsible party or give away assets, write down the admission dates, list all assets and income of the person and their spouse, ask about Medicare skilled-nursing coverage, gather financial and legal documents, and get a review from a licensed elder-law attorney or licensed specialist in your state before moving money or property." },
    { q: "What is the Medicaid spend-down amount?", a: "It is the countable assets above what Medicaid allows the applicant, and the at-home spouse if married, to keep. In 2026 the single applicant limit is a $2,000 base plus up to $8,000 excluded savings in Maine, $2,500 with $2,500 to $7,500 disregarded in New Hampshire, and $2,000 in Vermont." },
    { q: "How long is the Medicaid look-back in Maine, New Hampshire, and Vermont?", a: "All three states review gifts and transfers for less than fair market value made during the 60 months before a long-term care Medicaid application." },
    { q: "Is the emergency checklist free?", a: "Yes. This checklist and the state checklist summaries are free, and a specialist introduction is optional and only made if you ask for it." }
  ]
});

export const qaPages = [married, house, annuity, checklist];
