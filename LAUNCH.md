# Launch guide: Northern New England Medicaid Guide

Static site built into `dist/` by `npm run build` (Node 20+). All internal links are relative, so the site works at a domain root (Cloudflare Pages or a custom domain) and under a GitHub Pages project path.

## 1. Deploy on Cloudflare Pages (recommended)

1. In the Cloudflare dashboard go to **Workers & Pages > Create > Pages > Connect to Git**, and pick **mbbcp/me-nh-medicaid-guide**.
2. Build settings: **Framework preset:** None. **Build command:** `npm run build`. **Build output directory:** `dist`.
3. (Optional) Add an environment variable `SITE_URL` with your final URL (for example `https://yourdomain.com`, no trailing slash) so canonical tags, `sitemap.xml`, and `llms.txt` use it. The default is `https://me-nh-medicaid-guide.pages.dev`.
4. Click **Save and Deploy**. The `functions/` folder is picked up automatically, so `POST /api/inquiry` works.

### Configure the inquiry form (Resend)

In **Settings > Variables and Secrets** add:

| Name | Type | Value |
| --- | --- | --- |
| `RESEND_API_KEY` | Secret | Your Resend API key |
| `INQUIRY_TO_EMAIL` | Plain text or secret | Inbox that should receive lead alerts |
| `INQUIRY_FROM_EMAIL` | Plain text (optional) | e.g. `Northern New England Medicaid Guide <inquiries@yourdomain.com>` after verifying the domain in Resend |

Redeploy after adding variables. Until they are set, the form returns a friendly "not configured yet" message.

**Test:** open `/contact/`, submit a test inquiry, and confirm the alert email arrives. A submission that fills the hidden "Company website" field is silently dropped as spam.

## 2. Optional: GitHub Pages

The included workflow (`.github/workflows/pages.yml`) builds `dist/` and deploys it. Enable it under **Settings > Pages > Source: GitHub Actions**. GitHub Pages cannot run `functions/api/inquiry.ts`, so the form will show "not active on this hosting setup" there. Use Cloudflare Pages if you want inquiries.

## 3. After launch: SEO

- Add the site to Google Search Console and Bing Webmaster Tools, then submit `/sitemap.xml`.
- `/llms.txt` summarizes the site and key figures for AI search tools (ChatGPT, Grok, Gemini, Perplexity).
- Each page has a unique title and description, canonical URL, Open Graph tags, and Article/FAQPage JSON-LD.

## 4. Phase 1 sponsor onboarding (compliant)

Phase 1 routes inbound inquiries to existing qualified professionals for a **flat fee**. It does not sell insurance.

1. **Vet candidates:** elder-law attorneys licensed in Maine (Maine Board of Overseers of the Bar) or New Hampshire (NH Bar Association), or insurance producers with an active license from the Maine Bureau of Insurance or NH Insurance Department for any insurance-related work.
2. **Use flat fees only.** Charge a fixed monthly or per-placement marketing fee that does **not** depend on whether a lead retains the professional, the value of the case, or any product sold. Per-lead or percentage-based payments to non-lawyers can raise fee-splitting, referral-fee, and insurance anti-rebating/anti-inducement issues. Have an attorney licensed in the relevant state review the arrangement before signing.
3. **Written agreement:** define the flat fee, exclusivity (optional, by state), response-time expectations, privacy/confidentiality duties, and that the professional, not this site, gives advice.
4. **Consent and disclosure:** the form requires consent before details are shared. Keep the footer and form disclosures that the site is educational, not a law firm, and not an insurance solicitation.
5. **Route manually at first:** forward lead alert emails to the sponsor, and track response times and outcomes.
6. **Phase 2 (optional later):** Michael may obtain his own insurance license and partner with a product. Keep educational content separate from any future solicitation, and follow state advertising rules.

## Figures

Verified figures and sources are stored in `src/data/figures.json` and cited on the Maine and New Hampshire guides. Re-check each January (and July for spousal income standards) and update `src/data/figures.json`, `src/assets/calculator.js`, and page copy together.
