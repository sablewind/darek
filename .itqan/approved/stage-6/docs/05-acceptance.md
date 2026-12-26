---
id: acceptance
version: 1
status: approved
approved_at: 2026-12-26
depends_on: docs/04-plan.md
---

# Acceptance Report: Darek (دارَك)

> **Approve this if:** the live page and app look right to you and the known gaps below are acceptable.

**35 of 35 criteria PASS with evidence; 0 FAIL.** The Android app has not been tried on a phone, and the showcase page still has no way for investors to contact you.

## Scale
Demo. Not included: competitor research as a stage, a constitution, a separate technical design, security and performance targets, per-task independent review, exploratory testing, quality indices. Sample data only; identity checks and payments are simulated.

## How to run it
- Live: https://sablewind.github.io/darek/ (demo at `demo.html`)
- Android: https://github.com/sablewind/darek/releases/latest
- Local, from `app/`: `npm install`, then `npm run dev`, then http://localhost:5173 (showcase: `/showcase.html`)

## Try it
1. Open the live page, switch the language, and pick an audience.
2. In the demo, open the Abdoun flat, verify with Sanad, choose dates and send an offer.
3. In Account, switch to Ahmad, open Deals and accept the offer.
4. Open the deal and complete its four steps.
5. In Account, switch to another person and see the home list re-rank.

## Known gaps and follow-ups
- **No investor contact.** `CONTACT_EMAIL` in `app/src/config.ts` is empty, so no contact button shows.
- **Not tried on a phone:** install, back gesture, safe areas, splash screen.
- **Claims to confirm before sharing:** the comparison table ("sites we reviewed", August 2026), the earnings mapping, and "a say in what gets built first" for investors.
- **Release v0.2.0 has no APK** (its signing step failed); v0.2.1 and later do.
- **Maps** use Esri tiles for both street and satellite (assumption A-02 names OpenStreetMap). Check Esri's terms before commercial use.
- **Release pull requests show no checks,** and the APK job does not wait for the browser tests.

## Deviations from the design and plan
- Two demo people added (Samer, Emma) so each situation in the spec has one.
- Extra controls so the app works: custom lease term, month arrows, compare add/remove, reset, edit listing.
- Deal screen: a Message button, and "documents checked" in the log where the mockup said "deposit received".
- Review screen starts at zero stars; the add-property form opens empty.
- The demo label inside the app is on the Account screen only.
- The build was reviewed once as a whole. Gaps found (disputes and reviews missing from the deal log, owners able to send offers and messages) were fixed and re-checked.

## Design quality
- UI scan (375x812, with axe): PASS on all 16 app routes and the showcase as the default person, and on the owner routes (`#/owner`, `#/add`, `#/edit/p1`, `#/deals`) as Ahmad. It first failed on maps labelled as images while holding controls; fixed. Some targets are under 24px (map credit link 51x14, "Change" 52x21). The scan was run with installed Edge.
- Design critique of built screens: 3.7/5 "revise" (one sample). Hierarchy 4, typography 4, colour 4, spacing 4, consistency 3, fit 4, polish 3. All five top fixes were then applied and checked by screenshot; not re-scored.

## Browser and device matrix
- Edge (Windows), desktop and phone widths: tested.
- Chromium (GitHub Actions): full suite tested.
- Android phone or emulator: not tested (no Android SDK here).
- Safari, Firefox, iOS: not tested.

## Non-functional requirements
The brief sets none at Demo scale.

## Version 2 changes
Rent / Buy with 16 homes for sale; the feed is personalised only after verification; a folding benefits and features panel on the showcase page. The UI scan passed on the changed screens. The design critique was not repeated. Opening the demo with `?preview=1` shows the default demo person as verified, which the showcase picture uses.

## Test summary
`npm test` -> 22 passed (8 files). `npx playwright test` -> 46 passed. No skips. Changed tests: two map assertions now look for a region instead of an image, matching the accessibility fix.

## Results by acceptance criterion
- AC-01.1 PASS. Evidence: `AC-01.1 the story runs from the problem to contact` in `app/e2e/showcase.spec.ts`; `npx playwright test` -> 46 passed. The test checks section order, not every section's content.
- AC-01.2 PASS. Evidence: `AC-01.2 picking an audience shows its benefits and features` in `app/e2e/showcase.spec.ts`; `npx playwright test` -> 46 passed.
- AC-01.3 PASS. Evidence: `AC-01.3 the whole page follows the language and its direction` in `app/e2e/showcase.spec.ts`; `npx playwright test` -> 46 passed.
- AC-01.4 PASS. Evidence: `AC-01.4 the live demo runs the app without an account` in `app/e2e/showcase.spec.ts`; `npx playwright test` -> 46 passed.
- AC-01.5 PASS. Evidence: `AC-01.5 the demo label sits by the demo and the download` in `app/e2e/showcase.spec.ts`; `npx playwright test` -> 46 passed.
- AC-01.6 PASS. Evidence: `AC-01.6 release workflow attaches a versioned APK and the page links to it` in `app/e2e/release.spec.ts`; `AC-01.6 the signing key decodes despite stray bytes` in `app/e2e/release.spec.ts`; `npx playwright test` -> 46 passed. Also: release v0.2.2 on GitHub carries `darek-0.2.2.apk`; the workflow's signature check passed. Not installed on a phone.
- AC-01.7 PASS. Evidence: `AC-01.7 a foldable panel lists each audience's benefits and the features` in `app/e2e/showcase.spec.ts`; `npx playwright test` -> 46 passed.
- AC-02.1 PASS. Evidence: `AC-02.1 Arabic for an Arabic phone, English otherwise, with a manual switch` in `app/e2e/browse.spec.ts`; `npx playwright test` -> 46 passed.
- AC-02.2 PASS. Evidence: `AC-02.2 filters show only matches, with the same count in list and map` in `app/e2e/browse.spec.ts`; `npx playwright test` -> 46 passed.
- AC-02.3 PASS. Evidence: `AC-02.3 property page shows photos, price, details, verification and satellite view` in `app/e2e/browse.spec.ts`; `npx playwright test` -> 46 passed.
- AC-02.4 PASS. Evidence: `AC-02.4 a dark phone theme gives the dark app` in `app/e2e/browse.spec.ts`; `npx playwright test` -> 46 passed.
- AC-02.5 PASS. Evidence: the three `AC-02.5` tests in `app/e2e/browse.spec.ts`; `npx playwright test` -> 46 passed.
- AC-02.6 PASS. Evidence: `AC-02.6 reels show one home at a time, and a swipe up brings the next` in `app/e2e/reels.spec.ts`; `npx playwright test` -> 46 passed.
- AC-03.1 PASS. Evidence: `AC-03.1 offer asks for verification first` in `app/e2e/recommend.spec.ts`; `npx playwright test` -> 46 passed.
- AC-03.2 PASS. Evidence: `AC-03.2 the feed suits the person and says why each home fits` in `app/e2e/recommend.spec.ts`; `npx playwright test` -> 46 passed.
- AC-03.3 PASS. Evidence: the two `AC-03.3` tests in `app/e2e/recommend.spec.ts`; `npx playwright test` -> 46 passed.
- AC-04.1 PASS. Evidence: `AC-04.1 studios under 300` in `app/e2e/assistant.spec.ts`; `npx playwright test` -> 46 passed.
- AC-04.2 PASS. Evidence: `AC-04.2 unknown question offers suggestions` in `app/e2e/assistant.spec.ts`; `npx playwright test` -> 46 passed.
- AC-05.1 PASS. Evidence: `AC-05.1 save into a suggested, new or existing group` in `app/e2e/decide.spec.ts`; `npx playwright test` -> 46 passed.
- AC-05.2 PASS. Evidence: `AC-05.2 compare side by side without internet` in `app/e2e/decide.spec.ts`; `npx playwright test` -> 46 passed.
- AC-05.3 PASS. Evidence: `AC-05.3 a fifth property is refused` in `app/e2e/decide.spec.ts`; `npx playwright test` -> 46 passed.
- AC-05.4 PASS. Evidence: `AC-05.4 property history, newest first, without internet` in `app/e2e/decide.spec.ts`; `npx playwright test` -> 46 passed.
- AC-06.1 PASS. Evidence: `AC-06.1 an owner is not offered to send an offer` in `app/e2e/deal.spec.ts`; `AC-06.1 six-month offer waits` in `app/e2e/offer.spec.ts`; `npx playwright test` -> 46 passed.
- AC-06.2 PASS. Evidence: `AC-06.2 accept shows on both sides and books the dates` in `app/e2e/offer.spec.ts`; `npx playwright test` -> 46 passed.
- AC-06.3 PASS. Evidence: `AC-06.3 one day overlap is refused` in `app/e2e/offer.spec.ts`; `npx playwright test` -> 46 passed.
- AC-07.1 PASS. Evidence: `AC-07.1 completing a step opens the next` in `app/e2e/deal.spec.ts`; `npx playwright test` -> 46 passed.
- AC-07.2 PASS. Evidence: `AC-07.2 everything in an active deal is logged with its time` in `app/e2e/deal.spec.ts`; `AC-07.2 a review and a dispute on an active deal are logged` in `app/e2e/deal.spec.ts`; `npx playwright test` -> 46 passed.
- AC-07.3 PASS. Evidence: `AC-07.3 a message shows in the conversation and gets a reply` in `app/e2e/deal.spec.ts`; `npx playwright test` -> 46 passed.
- AC-07.4 PASS. Evidence: `AC-07.4 review and dispute show their status` in `app/e2e/deal.spec.ts`; `npx playwright test` -> 46 passed.
- AC-07.5 PASS. Evidence: `AC-07.5 no platform fee amount is shown` in `app/e2e/deal.spec.ts`; `npx playwright test` -> 46 passed.
- AC-08.1 PASS. Evidence: `AC-08.1 pinned land appears in search` in `app/e2e/owner.spec.ts`; `npx playwright test` -> 46 passed.
- AC-08.2 PASS. Evidence: `AC-08.2 missing pin is named` in `app/e2e/owner.spec.ts`; `npx playwright test` -> 46 passed.
- AC-08.3 PASS. Evidence: `AC-08.3 featured badge without a price` in `app/e2e/owner.spec.ts`; `npx playwright test` -> 46 passed.
- AC-09.1 PASS. Evidence: `AC-09.1 valuation confirms its date` in `app/e2e/services.spec.ts`; `npx playwright test` -> 46 passed. The test books one of the five services (valuation).
- AC-09.2 PASS. Evidence: `AC-09.2 instalment is 620.24` in `app/e2e/services.spec.ts`; `npx playwright test` -> 46 passed.
