import figures from "./data/figures.json" with { type: "json" };

export const F = figures;
export const BRAND = "New England Medicaid Guide";
export const VERIFIED_LABEL = "Dec 22, 2026";
export const VERIFIED = "Figures last verified " + VERIFIED_LABEL + ". Standards change, often each January or July; confirm current amounts with the state agency or a qualified elder-law attorney licensed in your state.";

export const STATES = ["ME", "NH", "VT"].map((k) => figures[k]);

export const SOURCES = {
  ME: [
    "2026 MaineCare Eligibility Guidelines (Maine DHHS / CoverME.gov, revised June 23, 2026): individual and couple asset limits $2,000/$3,000, savings exclusion up to $8,000/$12,000, community spouse asset limit $162,660, penalty divisor $13,339, nursing facility income limit $2,982, 60-month look-back.",
    "MaineCare Eligibility Manual, 10-144 C.M.R. ch. 332: Part 19 community spouse asset allowance (community spouse keeps countable assets up to the spousal impoverishment amount), Part 16 section 4.47 savings exclusion (includes IRAs), Part 16 annuities purchased on or after Feb. 8, 2006 (State of Maine as remainder beneficiary), home equity limit $750,000.",
    "CareScout 2025 Cost of Care Survey, Maine: median semi-private nursing home room $13,976 a month, private room $14,904 a month.",
    "CMS informational bulletin on 2026 SSI and spousal impoverishment standards: spousal income standards $2,705 to $4,066.50."
  ],
  NH: [
    "NH DHHS State Release SR 26-01 (January 2026): 2026 resource and income standards.",
    "NH DHHS Medical Assistance Manual 419.03, Determining the Protected Resource Amount: protected amount is the spousal share (half) between the minimum spousal resource standard and the maximum; 2026 amounts $32,532 and $162,660 per the 2026 federal standards.",
    "NH DHHS Medical Assistance Manual 411, Annuities (SR 22-27): State of New Hampshire beneficiary requirements.",
    "NH DHHS Adult Assistance Manual 411, Individual Retirement Account: IRAs are a countable resource after deducting any early-withdrawal penalty.",
    "NH DHHS Policy Release 26-20, Nursing Facility Appendix A (July 1, 2026): statewide average private pay rate $423.82 a day / $12,892.60 a month.",
    "CareScout 2025 Cost of Care Survey, New Hampshire: median semi-private room $12,243 a month, private room $13,444 a month."
  ],
  VT: [
    "Vermont 2026 Standards Change for Healthcare (Department of Vermont Health Access, version 4, updated July 13, 2026): CSRA maximum $162,660, resource maximum $2,000, institutional income standard $2,982, personal needs allowance $79.93, substantial home equity limit $752,000, community spouse standard income allocation $2,707 and maximum $4,066.50, average private-patient nursing facility cost $12,535.13 a month / $417.84 a day (effective Oct. 1, 2025).",
    "Vermont Health Benefits Eligibility and Enrollment Rules, Part 5, Financial Methodologies, section 29.10: allocation deducts the greatest of the CSRA maximum, a fair-hearing amount, or a court-ordered amount; retirement fund and IRA exclusions.",
    "Vermont Health Benefits Eligibility and Enrollment Rules, Part 4, Special Rules for Medicaid Long-Term Care, section 25.03: annuities must name Vermont Medicaid as remainder beneficiary.",
    "Vermont Long-Term Care Application Information Packet (2026): applicant resource maximum $2,000; community spouse resource maximum $162,660 in 2026.",
    "CareScout 2025 Cost of Care Survey, Vermont: median semi-private room $14,113 a month, private room $15,528 a month."
  ]
};

export const sourcesHtml = (code) => `<ul class="sources">${SOURCES[code].map((s) => "<li>" + s + "</li>").join("\n")}</ul><p class="meta">Sources last verified ${VERIFIED_LABEL}.</p>`;

export const allSourcesHtml = () => ["ME", "NH", "VT"].map((c) => `<h3>${figures[c].name}</h3>${sourcesHtml(c)}`).join("\n");

export const faqHtml = (faqs) => `<section class="faq" aria-labelledby="faq-title"><h2 id="faq-title">Frequently asked questions</h2>${faqs.map((f) => `<div class="faq-item"><h3>${f.q}</h3><p>${f.a}</p></div>`).join("\n")}</section>`;

export const DISCLAIMER_SHORT = "Free educational information and a referral/matching service, not legal or financial advice; introductions to licensed state professionals are made only when you ask.";

// Plain-English UPL-safe positioning used on the homepage, state hubs, estimator, and Q&A pages.
export const uplBox = (p) => `<div class="disclaimer-box upl-disclosure"><p><strong>About this site:</strong> New England Medicaid Guide is free educational information and a referral/matching service. It helps families in Maine, New Hampshire, and Vermont connect with licensed elder-law attorneys or licensed Medicaid-compliant annuity and long-term care insurance specialists. It is not a law firm, does not give legal, tax, financial, or insurance advice, and does not represent anyone. Nothing on this site creates an attorney-client relationship. Any advice comes only from the independent licensed professional you choose to work with, on that professional's own terms. <a href="${link(p, "/disclaimer/")}">Full disclaimer</a>.</p></div>`;

// Crisis path: 60-second estimator -> free specialist review request.
export const crisisSteps = (p, formAnchor) => `<section class="crisis-steps" aria-labelledby="crisis-steps-title"><h2 id="crisis-steps-title">Two steps if a loved one is in, or entering, a nursing home</h2><ol><li><strong>Run the 60-second Crisis Asset Protection Estimator.</strong> Pick your state, say whether the person is married, and enter countable assets to see an illustration of what may be protected and what may be exposed under 2026 rules.</li><li><strong>Ask for a free licensed specialist review.</strong> Share your details and, if you check the optional introduction box, we can match you with a licensed elder-law attorney or licensed long-term care planning specialist in your state. Please don't move money, sign as the "responsible party," or buy any product before that review.</li></ol><div class="cta-row"><a class="btn btn-primary" href="${link(p, "/spend-down-calculator/")}">Start the 60-second Crisis Estimator</a><a class="btn btn-secondary" href="${formAnchor}">Request a free specialist review</a></div></section>`;

export const QA_LINKS = [
  ["/nursing-home-medicaid-married-couple-asset-protection/", "Nursing home Medicaid for a married couple: 2026 asset protection in Maine, NH &amp; Vermont"],
  ["/do-we-have-to-sell-our-house-for-medicaid-new-england/", "Do we have to sell our house for Medicaid in New England?"],
  ["/medicaid-compliant-annuity-crisis-planning-new-england/", "Medicaid-compliant annuities in a nursing home crisis: how they work"],
  ["/emergency-medicaid-spend-down-checklist/", "Emergency Medicaid spend-down checklist after a nursing home admission"]
];
export const qaLinksHtml = (p, exclude = "") => `<section class="qa-links" aria-labelledby="qa-links-title"><h2 id="qa-links-title">Crisis questions families ask most</h2><ul>${QA_LINKS.filter(([u]) => u !== exclude).map(([u, t]) => `<li><a href="${link(p, u)}">${t}</a></li>`).join("")}</ul></section>`;;

export const link = (p, path) => (path === "/" ? (p === "./" ? "./" : p) : p + path.slice(1));

// Lead form. opts: { id, state (ME|NH|VT|""), magnet (key), title, intro, button }
export const leadForm = (p, opts) => {
  const id = opts.id || "lead";
  const st = opts.state || "";
  const fixedState = st ? `<input type="hidden" name="state" value="${st}">` : "";
  const stateField = st
    ? `<p class="hint">State: <strong>${figures[st].name}</strong></p>`
    : `<div class="field"><label for="${id}-state">State where care is needed</label><select id="${id}-state" name="state" required><option value="">Choose a state</option><option value="ME">Maine</option><option value="NH">New Hampshire</option><option value="VT">Vermont</option></select></div>`;
  return `
<section id="${id}" class="lead-section" aria-labelledby="${id}-title">
<h2 id="${id}-title">${opts.title}</h2>
<p>${opts.intro}</p>
<form class="inquiry lead-form" action="/api/inquiry" method="post" data-magnet="${opts.magnet}" novalidate>
${fixedState}
<input type="hidden" name="lead_magnet" value="${opts.magnet}">
<div class="grid grid-2">
<div class="field"><label for="${id}-name">Your name (optional)</label><input id="${id}-name" name="name" autocomplete="name" maxlength="120"></div>
<div class="field"><label for="${id}-email">Email</label><input id="${id}-email" name="email" type="email" autocomplete="email" required maxlength="200"><p class="hint">Your checklist summary appears on this page right after you submit.</p></div>
</div>
${stateField}
<div class="grid grid-2">
<div class="field"><label for="${id}-marital">Marital status of the person needing care</label><select id="${id}-marital" name="marital_status" required><option value="">Choose one</option><option value="married">Married: one spouse needs nursing home care</option><option value="single">Single, widowed, or divorced</option><option value="unsure">Not sure</option></select></div>
<div class="field"><label for="${id}-timeline">Timeline</label><select id="${id}-timeline" name="timeline" required><option value="">Choose one</option><option value="now">Already in a facility or discharging now</option><option value="30days">Within the next 30 days</option><option value="planning">Planning ahead</option></select></div>
</div>
<div class="grid grid-2">
<div class="field"><label for="${id}-county">County (optional)</label><input id="${id}-county" name="county" maxlength="60"></div>
<div class="field"><label for="${id}-phone">Phone (optional)</label><input id="${id}-phone" name="phone" type="tel" autocomplete="tel" maxlength="40"></div>
</div>
<div class="field"><label for="${id}-notes">Anything else we should know (optional)</label><textarea id="${id}-notes" name="notes" maxlength="2000"></textarea><p class="hint">Please don't include Social Security numbers, account numbers, or medical record details.</p></div>
<div class="hp" aria-hidden="true"><label for="${id}-company">Company website</label><input id="${id}-company" name="company_website" tabindex="-1" autocomplete="off"></div>
<div class="field check"><input id="${id}-intro" name="request_intro" type="checkbox" value="yes"><label for="${id}-intro">Optional: I would also like a free introduction to a licensed ${st ? figures[st].name + " " : "state "}elder-law attorney or licensed long-term care planning specialist, and I agree my details may be shared with that independent professional for this purpose. I can decline any service.</label></div>
<button class="btn btn-primary" type="submit">${opts.button}</button>
<div class="form-status" role="status" aria-live="polite"></div>
<div class="checklist-result" hidden></div>
<div class="disclaimer-box"><strong>Please note:</strong> ${DISCLAIMER_SHORT} Submitting this form does not create an attorney-client relationship and is not a Medicaid application. This site does not recommend or sell any annuity or insurance product.</div>
</form>
</section>`;
};
