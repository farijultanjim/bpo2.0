# NexG production checklist

Checked items are source changes. Unchecked items require verification, approval, or implementation before launch unless marked optional.

## Phase 1 — Copy and navigation

- [x] Restore the market coverage and cost comparison in the Home hero. Give About, Services, Referrals, and Contact distinct introductions. Business figures approved in Phase 3.

- [x] Production build and TypeScript passed. ESLint reported no errors in app or components. Checked generated titles and obsolete contact anchors on all five pages.

- [x] Lead with freight forwarding, logistics and BPO. Keep property preservation and procurement visible. Introduce engineering next and branding, creative and marketing last.
- [x] Home: revise hero, infrastructure, onboarding, metrics, project introduction and FAQ. Cover all five categories without repeating the full directory in each section.
- [x] Services: retain all 19 services, clarify summaries and replace “shilling” terminology.
- [x] About: revise the introduction, operations heading and hiring comparison.
- [x] Referrals: explain which businesses can be referred.
- [x] Contact: make inquiry prompts and follow-up wording relevant to operations and project clients.
- [x] Update page metadata and shared footer copy. Correct the corrupted hero dash, 401(k) terminology and project labels.
- [x] Replace obsolete contact anchors with /contact. Centralize email, telephone links and office data in app/lib/company-contact.ts.
- [x] Remove misleading policy destinations, hide generic social links and replace the unavailable PDF download with a request link.

## Phase 2 — Lead delivery and navigation (deferred)

- [ ] **Blocker:** replace the Contact form’s simulated success timer with real submission. Deliver attachments securely or disable them. Test success, errors, retries and inbox delivery.
- [ ] Confirm the referral inbox. Replace email drafts with direct submission if required. Test on phones without a configured email app.
- [ ] Publish approved Privacy Policy and Terms of Service pages and link them in the footer.
- [ ] Supply official Facebook, LinkedIn, YouTube, X and Instagram URLs. Leave unavailable profiles hidden.
- [ ] Restore the hidden company deck link once the approved PDF is available.
- [ ] Retire /work-preview or restrict access. Noindex alone does not make it private.
- [ ] Optional: add a service selector and a project-only option to the Contact form.

## Phase 3 — Company details

- [x] Contact intro shows only contact@nexggs.com. Footer lists Dubai +971 52 427 5555, Doha +974 5055 5564 (main line), Dhaka +880 1681 640047, and no New York number.
- [ ] Verify legal name and the three street addresses in app/lib/company-contact.ts.
- [ ] Reconcile Florida and Sri Lanka references in About with the office list. Distinguish delivery hubs from offices and markets served.
- [x] Team confirmed 200+ specialists, 24/7 coverage, 24-hour responses and two-to-four-week onboarding.
- [x] Team confirmed up to 71% savings, 45K average annual savings (currency), $65K+ local vs ~$18K offshore, and the roles and markets covered.
- [x] Team confirmed SOC 2 wording, security controls, redundancy, 99.98% uptime SLA and training claims. Keep ISO claims hidden until verified.
- [x] Explain qualification, written rates, active positions and payout periods in the referral FAQ. No fixed commission promised.
- [ ] Approve referral eligibility, recurring payments, payout period, onboarding and partner certification wording.

## Client proof and release checks

- [x] Use the same five testimonials and photos from app/lib/testimonials.ts on Home and Contact.
- [ ] Verify publication rights for names, quotes, ratings and photos.
- [ ] Validate PayGlobal, Strata, CarePulse and OmniCorp project names and outcomes. Resolve CarePulse Health vs Logistics. Remove or anonymize unapproved examples.
- [ ] Add verified engineering, creative, property preservation and procurement work when available.
## Phase 4 — Search, performance and navigation

- [x] Generate robots.txt, sitemap.xml, canonical links, Open Graph and Twitter cards for five public pages. Include Organization and service catalog JSON-LD on Home.
- [x] Prioritize hero poster and defer below-fold media. Adjust responsive image hints and serve lighter video on narrow screens.
- [x] Route each Home category CTA to its Services detail anchor. Route About contact CTA to /contact.
- [x] Local production build, lint, internal anchor checks, five PNG previews, sitemap and robots verified. At 390px, all five pages fit the viewport and all five Home category titles initialized on scroll.
- [x] Local Home Lighthouse mobile audit (2026-12-17): SEO 100, performance 63, LCP 3.0 s, CLS 0, TBT 1,590 ms. Scores varied across runs; these are lab results.
- [ ] Reduce remaining long JavaScript tasks and retest on physical phones. Run Lighthouse on the four secondary pages too.
- [ ] Confirm https://nexggs.com as production origin or set SITE_URL before build. Verify production redirects, social previews and submit sitemap after launch.
- [ ] Review field LCP, INP and CLS after real traffic is available.
- [ ] Optional calendar: use one on-demand scheduler on Contact. Link from Home instead of loading a second embed.

- [ ] Test desktop and mobile layouts, text wrapping and reveals, routing, FAQ expansion, email and phone links, and both forms on the deployment.
- [ ] Run a production build and final lint check on the release commit.
