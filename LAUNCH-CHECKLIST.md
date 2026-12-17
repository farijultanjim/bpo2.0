# NexG production checklist

Checked items are source changes. Unchecked items require verification, approval, or implementation before launch unless marked optional.

## Phase 1 — Copy and navigation

- [x] Restore the market coverage and cost comparison in the Home hero. Give About, Services, Referrals, and Contact distinct introductions. Business figures still require approval below.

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

## Phase 2 — Lead delivery and navigation

- [ ] **Blocker:** replace the Contact form’s simulated success timer with real submission. Deliver attachments securely or disable them. Test success, errors, retries and inbox delivery.
- [ ] Confirm the referral inbox. Replace email drafts with direct submission if required. Test on phones without a configured email app.
- [ ] Publish approved Privacy Policy and Terms of Service pages and link them in the footer.
- [ ] Supply official Facebook, LinkedIn, YouTube, X and Instagram URLs. Leave unavailable profiles hidden.
- [ ] Supply the approved company deck or keep the request CTA after verifying form delivery.
- [ ] Retire /work-preview or restrict access. Noindex alone does not make it private.
- [ ] Optional: add a service selector and a project-only option to the Contact form.

## Company details — confirm before publishing

- [ ] Legal name and copyright: NexG Operations. Confirm domain and contact@nexg.com.
- [ ] New York: 47 Macdonough St, Apt 01, Brooklyn, NY 11216 · +1 (800) 592-7489.
- [ ] Dubai: B1906 East Wing, Latifa Towers, Sheikh Zayed Rd · +971 50 196 6827.
- [ ] Dhaka: Gulshan Avenue, Level-06, Dhaka - 1212, Bangladesh · +880 1880 858701. Confirm building and street number.
- [ ] Reconcile Florida and Sri Lanka references in About with the office list. Distinguish delivery hubs from offices and markets served.
- [ ] Validate 200+ specialists, 24/7 coverage, 24-hour responses and two-to-four-week onboarding.
- [ ] Verify up to 71% savings, 45K average annual savings (currency), $65K+ local vs ~$18K offshore, and the roles and markets covered.
- [ ] Confirm SOC 2 wording, security controls, redundancy, 99.98% uptime SLA and training claims. Keep ISO claims hidden until verified.
- [ ] Approve referral eligibility, recurring payments, payout period, onboarding and partner certification wording.

## Client proof and release checks

- [ ] Verify all five Home and four Contact testimonials, quotes, ratings, names, roles, photos and permissions. Replace reused portraits assigned to different people.
- [ ] Validate PayGlobal, Strata, CarePulse and OmniCorp project names and outcomes. Resolve CarePulse Health vs Logistics. Remove or anonymize unapproved examples.
- [ ] Add verified engineering, creative, property preservation and procurement work when available.
- [ ] Confirm production domain, canonical URLs, social previews and metadata for all five public pages.
- [ ] Test desktop and mobile layouts, text wrapping and reveals, routing, FAQ expansion, email and phone links, and both forms on the deployment.
- [ ] Run a production build and final lint check on the release commit.
