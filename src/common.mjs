
export const BRAND = "Northern New England Medicaid Guide";
export const VERIFIED = "Figures last checked December 22, 2026. Standards change, often each January or July; confirm current amounts with the state agency or a qualified elder-law attorney.";

export const srcME = `<ul class="sources">
<li>MaineCare Eligibility Manual, 10-144 C.M.R. ch. 332 (filed with the Maine Secretary of State): asset limits, savings exclusion, community spouse asset allowance, look-back.</li>
<li>CMS informational bulletin, <a href="https://www.medicaid.gov/federal-policy-guidance/downloads/cib04272026.pdf" rel="noopener">2026 SSI and Spousal Impoverishment Standards</a> (income cap of $2,982; spousal income standards).</li>
<li><a href="https://brevy.com/medicaid/maine/long-term-care-nursing-home" rel="noopener">Brevy Care, Maine Medicaid Nursing Home Coverage 2026</a> (secondary summary of MaineCare's 2026 guidelines, including the $162,660 community spouse asset allowance and $13,339 penalty divisor).</li>
<li><a href="https://www.lilisity.com/costs/maine/" rel="noopener">CareScout 2025 Cost of Care Survey, Maine</a> (median nursing home costs).</li>
</ul>`;

export const srcNH = `<ul class="sources">
<li>New Hampshire DHHS State Release <a href="https://www.dhhs.nh.gov/sr_htm/html/sr_26-01_dated_01_26.htm" rel="noopener">SR 26-01 (January 2026)</a> and Medical Assistance Manual <a href="https://www.dhhs.nh.gov/mam_htm/html/419_03_determining_the_protected_resource_amount_mam.htm" rel="noopener">419.03, Determining the Protected Resource Amount</a>.</li>
<li><a href="https://brevy.com/medicaid/new-hampshire/long-term-care" rel="noopener">Brevy Care, New Hampshire Medicaid Long-Term Care &amp; CFI Waiver (2026)</a> (secondary summary of NH 2026 standards).</li>
<li>NH DHHS Policy Release 26-20, Nursing Facility Appendix A rates (July 2026), penalty divisor as reported by <a href="https://clearmoneyguide.com/medicaid-penalty-divisor-new-hampshire/" rel="noopener">Clear Money Guide</a>.</li>
<li><a href="https://fundingdependency.com/resources/cost-of-care/new-hampshire/" rel="noopener">CareScout 2025 Cost of Care Survey, New Hampshire</a> (median nursing home costs).</li>
</ul>`;

export const formBlock = (prefix = "") => `
<section id="inquiry" aria-labelledby="inquiry-title">
<h2 id="inquiry-title">Ask to be connected with a qualified Medicaid planning professional</h2>
<p>If you would like to talk with an elder-law attorney or a licensed long-term care planning specialist who works with Maine or New Hampshire families, you can send a short request. There is no cost or obligation to send it.</p>
<form class="inquiry" id="inquiry-form" action="${prefix}api/inquiry" method="post" novalidate>
<div class="field"><label for="f-name">Your name</label><input id="f-name" name="name" autocomplete="name" required maxlength="120"></div>
<div class="grid grid-2">
<div class="field"><label for="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" maxlength="40"><p class="hint">Phone or email, whichever you prefer.</p></div>
<div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" maxlength="200"></div>
</div>
<div class="grid grid-2">
<div class="field"><label for="f-state">State where care is needed</label><select id="f-state" name="state" required><option value="">Choose a state</option><option value="ME">Maine</option><option value="NH">New Hampshire</option></select></div>
<div class="field"><label for="f-situation">Situation</label><select id="f-situation" name="situation" required><option value="">Choose one</option><option value="married">Married: one spouse needs nursing home care</option><option value="single">Single, widowed, or divorced applicant</option><option value="urgent_discharge">Urgent: hospital discharge to a nursing home is happening now</option></select></div>
</div>
<div class="field"><label for="f-timeline">Timeline</label><select id="f-timeline" name="timeline"><option value="">Choose one (optional)</option><option value="now">Already in a facility or discharging now</option><option value="30days">Within the next 30 days</option><option value="planning">Planning ahead</option></select></div>
<div class="field"><label for="f-notes">Anything you want the planner to know (optional)</label><textarea id="f-notes" name="notes" maxlength="2000"></textarea><p class="hint">Please don't include Social Security numbers, account numbers, or medical record details.</p></div>
<div class="hp" aria-hidden="true"><label for="f-company">Company website</label><input id="f-company" name="company_website" tabindex="-1" autocomplete="off"></div>
<div class="field check"><input id="f-consent" name="consent" type="checkbox" required><label for="f-consent">I understand this site is an educational resource, not a law firm or insurance agency, and I agree that my request may be shared with an independent elder-law attorney or licensed specialist who may contact me. I can decline any service.</label></div>
<button class="btn btn-primary" type="submit">Send my request</button>
<div id="form-status" class="form-status" role="status" aria-live="polite"></div>
<div class="disclaimer-box"><strong>Before you send:</strong> Submitting this form does not create an attorney-client relationship and is not an application for Medicaid, MaineCare, or any insurance product. This site does not recommend or sell any annuity or insurance policy. Whether to share your information with a professional is your choice, and you may also contact your state bar's lawyer referral service or your local Area Agency on Aging directly.</div>
</form>
</section>`;

export const faqHtml = (faqs) => `<section class="faq" aria-labelledby="faq-title"><h2 id="faq-title">Frequently asked questions</h2>${faqs.map(f => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join("\n")}</section>`;

export const ctaBand = (p) => `<div class="cta-row"><a class="btn btn-primary" href="${p}contact/#inquiry">Ask to be connected with a planner</a><a class="btn btn-secondary" href="${p}spend-down-calculator/">Use the spend-down estimator</a></div>`;
