import { F, VERIFIED, VERIFIED_LABEL, faqHtml, allSourcesHtml, leadForm, link, DISCLAIMER_SHORT } from "./common.mjs";

export const CHECKLISTS = {
  ME: {
    title: F.ME.leadMagnetTitle,
    items: [
      "Do not sign the nursing home admission agreement as the \"responsible party\" or give away money or property before getting advice from a Maine elder-law attorney.",
      "Write down the date of the hospital admission and the date nursing home care began; Maine looks at assets and transfers over the 60 months before a long-term care application.",
      "List every asset of the applicant and spouse: bank and savings accounts, IRAs and retirement accounts, investments, real estate, vehicles, life insurance, and annuities.",
      "Remember Maine's single-applicant limit: $2,000 base plus up to $8,000 of excluded savings (IRAs count as savings).",
      "If married, note Maine's community spouse asset allowance: the at-home spouse keeps countable assets up to $162,660 (2026).",
      "Check income against the $2,982 monthly nursing facility limit; ask about MaineCare's medically needy spend-down if income is higher.",
      "Ask the facility about Medicare skilled-nursing coverage, which can cover part of the first days after a qualifying hospital stay.",
      "Gather documents: ID, Medicare and insurance cards, power of attorney, bank and retirement statements, deeds, and records of any gifts in the last 5 years.",
      "Before buying any annuity, confirm it meets Maine's rules, including naming the State of Maine as remainder beneficiary in the required position.",
      "Apply for long-term care MaineCare through Maine DHHS Office for Family Independence, and ask about a resource assessment for married couples.",
      "Contact a Maine elder-law attorney or your local Area Agency on Aging for free or low-cost guidance."
    ]
  },
  NH: {
    title: F.NH.leadMagnetTitle,
    items: [
      "Do not sign as the \"responsible party\" or transfer money, a house, or a car before speaking with a New Hampshire elder-law attorney.",
      "Record the date nursing home care began; New Hampshire reviews transfers made in the 60 months before a long-term care application.",
      "List all resources of both spouses, including IRAs, which New Hampshire counts after deducting any early-withdrawal penalty.",
      "Remember the single-applicant limit: $2,500, with resources between $2,500 and $7,500 disregarded for nursing facility applicants age 18 or older.",
      "If married, estimate the protected resource amount: the greatest of half the couple's countable resources or $32,532, up to $162,660 (2026).",
      "Check income against the $2,982 monthly cap; New Hampshire has a medically needy route above the cap, so a Miller Trust is generally not required.",
      "Estimate any penalty: divide gifts by $423.82 a day (about $12,892.60 a month) to estimate days of ineligibility.",
      "Ask about Medicare skilled-nursing coverage after a qualifying hospital stay.",
      "Gather documents: ID, Medicare and insurance cards, power of attorney, statements, deeds, and records of gifts in the last 5 years.",
      "Before buying an annuity, confirm the State of New Hampshire is named as beneficiary in the position NH rules require.",
      "Apply through NH DHHS, and ask about ServiceLink or an elder-law attorney for guidance."
    ]
  },
  VT: {
    title: F.VT.leadMagnetTitle,
    items: [
      "Do not sign as the \"responsible party\" or give away assets before speaking with a Vermont elder-law attorney.",
      "Record the date long-term care began; Vermont reviews transfers in the 60 months before a long-term care application.",
      "List all resources of both spouses, including IRAs and pensions, and note whether any retirement fund is paying out over life expectancy.",
      "Remember Vermont's $2,000 resource maximum for a long-term care Medicaid applicant.",
      "If married, note Vermont's 2026 community spouse resource allocation maximum of $162,660; Vermont deducts the greatest of that maximum, a fair-hearing amount, or a court-ordered amount.",
      "Check income against the $2,982 monthly institutional income standard, and ask about the medically needy route.",
      "Estimate any penalty: divide gifts by $12,535.13 a month ($417.84 a day).",
      "Ask about Medicare skilled-nursing coverage after a qualifying hospital stay.",
      "Gather documents: ID, Medicare and insurance cards, power of attorney, federal tax returns for the last 5 years, statements, deeds, and records of gifts.",
      "Before buying an annuity, confirm Vermont Medicaid is named remainder beneficiary in the required position.",
      "Contact Vermont Long Term Care Customer Service or an elder-law attorney; authorized representative forms are available if someone is helping with the application."
    ]
  }
};

const checklistFaqs = [
  { q: "What should a family do in the first 72 hours of a nursing home admission?", a: "Avoid signing as the financially responsible party or giving away assets, write down key dates, list all assets and income of both spouses, gather financial and legal documents, ask about Medicare skilled-nursing coverage, and contact an elder-law attorney licensed in the state before moving money or property." },
  { q: "Are the state checklists free?", a: "Yes. Each 2026 state checklist summary is free and appears on screen right after you submit the short request form." },
  { q: "Will someone contact me if I request a checklist?", a: "Only if you check the optional box asking for a free introduction to a licensed state elder-law attorney or specialist. Otherwise your details are not shared with any professional." }
];

export const checklistHub = {
  path: "/crisis-checklist/",
  nav: "Free checklists",
  title: "Free 2026 Nursing Home Medicaid Crisis Checklists: Maine, New Hampshire & Vermont",
  description: "Request a free 2026 nursing home Medicaid checklist for Maine, New Hampshire, or Vermont, with optional free introduction to a licensed state specialist.",
  h1: "Free 2026 nursing home Medicaid crisis checklists by state",
  faqs: checklistFaqs,
  body: (p) => `
<nav class="crumbs" aria-label="Breadcrumb"><a href="${link(p, "/")}">Home</a> &rsaquo; <span>Free checklists</span></nav>
<section class="hero">
<p class="eyebrow">Free lead magnets &middot; 2026</p>
<h1>Free 2026 nursing home Medicaid crisis checklists by state</h1>
<p class="answer"><strong>Short answer:</strong> Choose Maine, New Hampshire, or Vermont to get that state's free 2026 nursing home and spend-down checklist summary, shown on screen right after you submit. You can also optionally ask for a free introduction to a licensed specialist in that state.</p>
<p class="meta">${VERIFIED}</p>
</section>
<div class="grid grid-3">
${["ME", "NH", "VT"].map((c) => `<article class="card"><h2 style="font-size:1.25rem">${CHECKLISTS[c].title}</h2><p>First steps, documents to gather, and 2026 ${F[c].name} figures.</p><p><a class="btn btn-secondary" href="#checklist-${F[c].slug}">Request the ${F[c].name} checklist</a></p><p><a href="${link(p, "/" + F[c].slug + "/")}">Read the ${F[c].name} guide</a></p></article>`).join("\n")}
</div>
${["ME", "NH", "VT"].map((c) => leadForm(p, { id: "checklist-" + F[c].slug, state: c, magnet: F[c].leadMagnet, title: "Get Free " + CHECKLISTS[c].title, intro: "Complete the short form to see the " + F[c].name + " checklist summary.", button: "Get Free " + CHECKLISTS[c].title })).join("\n")}
<div class="disclaimer-box"><strong>Compliance note:</strong> ${DISCLAIMER_SHORT}</div>
${faqHtml(checklistFaqs)}
`
};

const methodFaqs = [
  { q: "Where do the 2026 figures on New England Medicaid Guide come from?", a: "Figures come from official state publications: the 2026 MaineCare Eligibility Guidelines and MaineCare Eligibility Manual, New Hampshire DHHS releases and manuals, Vermont's 2026 Standards Change for Healthcare and Vermont eligibility rules, plus CMS spousal impoverishment standards and the CareScout 2025 Cost of Care Survey for nursing home costs." },
  { q: "How often are the figures checked?", a: "Figures were last verified on Dec 22, 2026. Medicaid standards often change each January, and spousal income standards can change on July 1, so figures are re-checked at those times." }
];

export const methodology = {
  path: "/methodology/",
  nav: "Methodology",
  title: "Methodology, Sources & Editorial Standards | New England Medicaid Guide",
  description: "How New England Medicaid Guide researches and verifies 2026 Medicaid nursing home figures for Maine, New Hampshire, and Vermont, with sources, last-checked date, and disclosures.",
  h1: "Methodology, sources, and editorial standards",
  faqs: methodFaqs,
  body: (p) => `
<nav class="crumbs" aria-label="Breadcrumb"><a href="${link(p, "/")}">Home</a> &rsaquo; <span>Methodology</span></nav>
<h1>Methodology, sources, and editorial standards</h1>
<p class="answer"><strong>Short answer:</strong> Every dollar figure on this site is taken from official state Medicaid publications, CMS standards, or the CareScout Cost of Care Survey, and was last verified on ${VERIFIED_LABEL}. Worked examples are illustrations only.</p>
<h2>Editorial standards</h2>
<ul>
<li>We prefer official state agency publications and rules, then federal CMS standards, then the CareScout Cost of Care Survey for costs.</li>
<li>We do not publish figures we cannot trace to a source, and we label illustrative examples clearly.</li>
<li>Content is educational and written in plain English for families, not as advice for any individual situation.</li>
<li>We re-check figures each January and after July spousal-income updates.</li>
</ul>
<h2>Disclosure</h2>
<div class="disclaimer-box"><p><strong>Unlicensed educational resource.</strong> ${DISCLAIMER_SHORT} New England Medicaid Guide is not a law firm, is not licensed to give legal, tax, financial, or insurance advice, and does not sell, recommend, or solicit insurance or annuity products. It is not affiliated with or endorsed by MaineCare, the Maine Department of Health and Human Services, the New Hampshire Department of Health and Human Services, the Vermont Agency of Human Services, or any government agency.</p><p>If you ask for an introduction, your details may be shared with an independent elder-law attorney or licensed specialist in your state. Any arrangement with such professionals is a flat marketing fee and is not based on whether you hire them or buy any product.</p></div>
<h2>Sources by state</h2>
${allSourcesHtml()}
${faqHtml(methodFaqs)}
`
};

export const disclaimer = {
  path: "/disclaimer/",
  title: "Disclaimer & Privacy | New England Medicaid Guide",
  description: "Educational disclaimer and privacy information for New England Medicaid Guide, covering Maine, New Hampshire, and Vermont nursing home Medicaid information.",
  h1: "Disclaimer and privacy",
  body: (p) => `
<h1>Disclaimer and privacy</h1>
<h2>Educational resource only</h2>
<p>New England Medicaid Guide is an independent educational resource. It is not a law firm and does not provide legal, tax, or financial advice. It does not sell, recommend, or solicit insurance or annuity products. It is not affiliated with or endorsed by MaineCare, Maine DHHS, NH DHHS, the Vermont Agency of Human Services, or any government agency. Rules and figures change; confirm with the state agency or a qualified elder-law attorney licensed in your state.</p>
<h2>Privacy</h2>
<p>When you submit a form, we receive the details you enter (such as email, state, marital status, timeline, and optional name, phone, county, and notes). We use them to show your checklist and, only if you check the optional introduction box, to share them with an independent licensed professional in your state. We do not sell personal information. Please do not submit Social Security numbers, account numbers, or medical records. Form submissions are delivered by email through Resend, an email delivery provider.</p>
<p>See also our <a href="${link(p, "/methodology/")}">methodology and sources</a>.</p>
`
};

export const notFound = {
  path: "/404.html",
  noindex: true,
  title: "Page not found | New England Medicaid Guide",
  description: "The page you requested could not be found. Browse the Maine, New Hampshire, and Vermont Medicaid nursing home guides.",
  h1: "Page not found",
  body: (p) => `<h1>Page not found</h1><p>Try the <a href="${link(p, "/")}">home page</a>, or go to <a href="${link(p, "/maine/")}">Maine</a>, <a href="${link(p, "/new-hampshire/")}">New Hampshire</a>, <a href="${link(p, "/vermont/")}">Vermont</a>, or the <a href="${link(p, "/crisis-checklist/")}">free checklists</a>.</p>`
};
