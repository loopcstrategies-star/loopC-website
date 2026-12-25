# LoopC architecture audit and go-live notes

Last updated: 25 Dec 2026. Covers the `site/` marketing app and the `erp/` customer portal and admin.

## 1. How the system fits together

| App | Purpose | Stack | Hosting |
|---|---|---|---|
| `site/` | Public marketing website (www.loopcstrategies.com) | Next 16, React 19, Tailwind 4, zod | Railway |
| `erp/` | Customer portal (`/app`), checkout, Super Admin (`/admin`), website CMS and public CMS API | Next 16, Prisma 7 + Postgres, NextAuth 5 (JWT), Razorpay | Vercel (loopc-erp.vercel.app) |
| LoopC BCS application | The actual business software customers use | Separate product, linked from the portal via `ERP_APP_URL` | Not in this repo |

The site reads content from the portal's public API (`/api/public/site`, `/pages/{slug}`, `/services`, `/plans`, `/faqs`, `/blog`) with a 5-second timeout and 30-second revalidation. When the API is unavailable, every page falls back to the copy in `site/lib/*`. Contact enquiries go from the site's `/api/contact` route to the portal's `/api/public/contact`, with Formspree as a fallback.

The portal does not run LoopC BCS itself. It sells subscriptions and shows an "Open LoopC BCS" link once a subscription is active. There is no single sign-on or provisioning between the portal and the BCS application.

## 2. What changed in this redesign

### Marketing site
- **Brand:** primary `#087BFF`, cyan `#00B9F1`, navy `#080D18`; Plus Jakarta Sans for headings, Inter for body. Tokens live in `site/app/globals.css`. Shared components: `components/ui/button.tsx`, `section.tsx`, `icon.tsx`.
- **Navigation:** header mega menus for Products, Services and Industries; mobile drawer with focus trap; new footer with Products, Services, Company and Contact columns.
- **Products:** `/products`, `/products/bcs` and six module pages under `/products/bcs/{erp, accounting, sales-purchase, inventory, jewellery, analytics}`. ERP is presented as a BCS module, not a separate product. Module content is in `site/lib/bcs.ts`.
- **Services:** 11 required routes plus `dashboard-development`, grouped on `/services`. CMS service copy overrides matching slugs (`site/lib/cms-services.ts`).
- **Industries:** 10 industries, jewellery featured. Each page is labelled "Ready-made in LoopC BCS", "LoopC BCS + custom" or "Custom development".
- **New pages:** `/process`, `/faq` (searchable, includes CMS FAQs), `/resources`.
- **Contact:** three journeys via `?intent=demo|project|support`, with per-field validation. The API accepts an optional `businessSize`.
- **Honesty fixes:** product visuals are HTML illustrations labelled "Illustration" and "Sample data", replacing PNG "live" screenshots. Unbacked claims ("Get Started Free", "No setup fees") were removed. No clients, testimonials or statistics are invented.
- **SEO:** unique titles per page (duplicate title suffix fixed), SoftwareApplication, FAQPage and Breadcrumb schemas, updated sitemap.
- **Housekeeping:** `middleware.ts` renamed to `proxy.ts` (Next 16), 24 unused components deleted.

### Redirects (`site/next.config.ts`)
| Old URL | New URL |
|---|---|
| `/erp`, `/erp/*`, `/benefits`, `/bcs` | `/products/bcs` |
| `/features` | `/products/bcs#modules` |
| `/erp/pricing` | `/pricing` |
| `/demo`, `/request-demo`, `/free-demo` | `/contact?intent=demo` |
| `/support` | `/contact?intent=support` |
| `/portfolio`, `/case-studies` | `/work` |
| `/services/erp-solutions` | `/products/bcs` |
| `/services/{custom-software, web-applications, mobile-applications, saas-applications, business-dashboards, ui-ux, api-integrations, business-automation, support-growth}` | the new slug for each |

`/faq` previously redirected permanently to `/erp`. Browsers that cached that 308 may keep redirecting until their cache clears.

### Portal and admin
- Customer-facing "LoopC ERP" text renamed to "LoopC BCS": login, account page, sidebar, checkout modal, success page, invoice PDF header and page title.
- **CMS data-loss fix:** saving a page in the admin no longer wipes section fields the editor does not send (for example `imageUrl`).
- **`seed-cms.ts` is now create-only.** It previously overwrote edited content, deleted all FAQs and testimonials, republished drafts and inserted a placeholder testimonial.
- **Security:** a session can only switch to a company the user belongs to; cancelling or changing the plan requires `billing.manage` (company owners are always allowed).

## 3. Open issues (not fixed; need a decision)

Severity reflects business impact. Items marked **billing** change payment behaviour and were deliberately left for the owner to decide.

| # | Severity | Issue | Where |
|---|---|---|---|
| 1 | Critical, billing | An ACTIVE subscription never expires at its renewal date, so one payment gives permanent access. `renewSubscription` is never called. | `erp/src/server/jobs/billing-jobs.ts`, `access/subscription.ts` |
| 2 | Critical, billing | Upgrades apply immediately without charging the prorated amount. | `BillingService.scheduleOrApplyPlanChange` |
| 3 | Critical, billing | Without `RAZORPAY_KEY_ID`/`SECRET`, the mock provider accepts any webhook and `/api/checkout/mock-complete` activates subscriptions for free. **Confirm production has both keys set.** | `erp/src/server/billing/razorpay.ts` |
| 4 | High | `/api/cron/billing` is open to anyone when `CRON_SECRET` is not set. **Set `CRON_SECRET` in Vercel.** | `erp/src/app/api/cron/billing/route.ts` |
| 5 | High | No login rate limiting or lockout; no password reset. | `erp/src/server/auth/config.ts` |
| 6 | High | `RateLimitBucket` has no migration, so the shared rate limiter silently falls back to per-instance memory. | `erp/prisma/schema.prisma` |
| 7 | Medium | A failed first payment sets the subscription to PAST_DUE; with no subscription the webhook returns 500 and Razorpay retries. | `service.ts` `markPaymentFailed` |
| 8 | Medium | Super-admin rights are read from the 30-day JWT, so a demoted admin keeps access until the token expires. | `erp/src/server/auth/index.ts` |
| 9 | Medium | Site enquiries are forwarded server-side, so all visitors share one portal rate-limit bucket (5 per minute). | `site/app/api/contact/route.ts` |
| 10 | Medium | SEO "create" form nulls Open Graph fields on an existing slug; plan edits drop disabled features and custom labels. | `seo-client.tsx`, `plans-client.tsx` |
| 11 | Medium | Portal has no security headers or CSP; site has headers but no CSP. | both `next.config.ts` |
| 12 | Low | Portal still uses the deprecated `middleware.ts` name. It works; rename to `proxy.ts` with an auth regression test. | `erp/src/middleware.ts` |
| 13 | Low | Invoice PDF has no GSTIN block (may be needed for Indian GST invoices). | `erp/src/server/billing/invoices.ts` |
| 14 | Low | Page-hero JPGs in `site/public/images/page-heroes` total about 7.7 MB in the repo (served optimised by `next/image`). | `site/public` |
| 15 | Low | Plan feature keys (accounting, invoicing, inventory, crm, hr, payroll, api…) don't map one-to-one to the six BCS modules. Restructuring needs a data migration of `PlanFeature.moduleKey`. | `erp/src/lib/constants.ts` |

No automated test suite exists in either app.

## 4. Go-live checklist

**Before pushing**
- [ ] Review the site locally (`npm run build && npx next start` in `site/`, with `ERP_API_URL` set).
- [ ] Confirm production env: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `CRON_SECRET` (portal); `ERP_API_URL`, `NEXT_PUBLIC_ERP_URL` (site).

**After deploying**
- [ ] Open `/`, `/products/bcs`, a module page, `/services`, `/industries/jewellery`, `/contact?intent=demo` on www.loopcstrategies.com.
- [ ] Check redirects: `/erp`, `/features`, `/services/custom-software`.
- [ ] Send one test enquiry and confirm it appears in Admin → Website → Contacts.
- [ ] In Admin → Website, update content still using old seed copy:
  - Home hero and CTA (the site ignores the three known legacy titles until edited).
  - BCS Product page intro.
  - FAQ entries that say "LoopC ERP" (the site displays them as "LoopC BCS" until edited).
- [ ] Log in to the portal, check the "Open LoopC BCS" link, and open an invoice PDF.

**Content still needed from LoopC**
- [ ] Real BCS screenshots to replace or sit beside the illustrations.
- [ ] Phone number and WhatsApp (shown only when set in Admin → Website → Site settings).
- [ ] Client case studies and testimonials (only real ones; currently Coacher Max only).
- [ ] DNS for `admin.loopcstrategies.com` if the admin subdomain is wanted (currently it does not resolve; admin works at loopc-erp.vercel.app/admin).

## 5. Verification performed locally

- `site`: `tsc --noEmit`, `eslint` and `next build` pass (57 pages generated).
- `site`: all 44 sitemap pages return 200, unknown URLs return 404, old URLs redirect, and a crawl of 69 internal links found none broken.
- `site`: contact API rejects invalid input (400) and silently accepts honeypot submissions; the form shows per-field errors. No real enquiry was sent.
- `erp`: `tsc --noEmit` and `eslint` pass (5 pre-existing warnings in `razorpay.ts`). `next build` compiles and type-checks; page-data collection needs `DATABASE_URL`, which is only available in production.
- The portal could not be run locally (no database), so portal changes were verified by type-checking only.
