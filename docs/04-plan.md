---
id: plan
version: 1
status: approved
approved_at: 2026-12-26
depends_on: docs/01-product-spec.md
---

# Implementation Plan: Darek (دارَك)

> **Approve this if:** the order makes sense and nothing is missing. It includes pushing to `sablewind/darek` and publishing the page and releases.

## Milestones
- M1 Find: browse, recommendations, assistant (T-001 to T-004).
- M2 Decide and close: compare, offer, deal (T-005 to T-007).
- M3 Own and serve: listings and services (T-008, T-009).
- M4 Show: showcase page, APK, versioning, publishing (T-010, T-011).

## Tasks

## P1 stories

### T-001 Walking skeleton
- **Goal:** a Vite React app in `app/` that starts on port 5173 with design tokens, both languages, both themes and the five-tab shell; local git repo committing as `sablewind` with its no-reply email.
- **Covers:** none
- **Depends:** none
- **Files:** app/package.json, app/vite.config.ts, app/tsconfig.json, app/index.html, app/src/main.tsx, app/src/App.tsx, app/src/theme.css, app/src/i18n.tsx, app/src/store.ts, app/README.md, app/CLAUDE.md, app/playwright.config.ts, app/e2e/smoke.spec.ts, .itqan/commands.json, .gitignore
- **Test first:** "shell shows the five tabs"
- **Verify:** `cd app && npx playwright test smoke` -> 1 passed

### T-002 Browse and search
- **Goal:** seeded properties, home list, filters, list and map, property page with satellite view.
- **Covers:** AC-02.1, AC-02.2, AC-02.3, AC-02.4
- **Depends:** T-001
- **Files:** app/src/data/seed.ts, app/src/components/, app/src/screens/Home.tsx, app/src/screens/Search.tsx, app/src/screens/Property.tsx, app/public/img/, app/e2e/browse.spec.ts
- **Contract:** SCR-02, SCR-03, SCR-04
- **Test first:** "AC-02.1", "AC-02.2", "AC-02.3", "AC-02.4": phone language, filtered counts match in list and map, unverified label, dark theme
- **Verify:** `cd app && npx playwright test -g "AC-02\."` -> 4 passed

### T-003 Recommendations and verification
- **Goal:** simulated Sanad or passport check, demo person switcher, ranked feed with reasons.
- **Covers:** AC-03.1, AC-03.2
- **Depends:** T-002
- **Files:** app/src/rank.ts, app/src/screens/Verify.tsx, app/src/screens/Account.tsx, app/e2e/recommend.spec.ts
- **Contract:** SCR-05, SCR-18
- **Test first:** "AC-03.1 offer asks for verification first", "AC-03.2 foreign student sees a university studio first with its reason"
- **Verify:** `cd app && npx playwright test -g "AC-03\."` -> 2 passed

### T-004 Assistant
- **Goal:** scripted question matching with result cards and suggestions.
- **Covers:** AC-04.1, AC-04.2
- **Depends:** T-002
- **Files:** app/src/assistant.ts, app/src/screens/Assistant.tsx, app/e2e/assistant.spec.ts
- **Contract:** SCR-06
- **Test first:** "AC-04.1 studios under 300", "AC-04.2 unknown question offers suggestions"
- **Verify:** `cd app && npx playwright test -g "AC-04\."` -> 2 passed

### T-005 Save, compare and history
- **Goal:** named and suggested groups, comparison of up to four, property history, all from data on the device.
- **Covers:** AC-05.1, AC-05.2, AC-05.3, AC-05.4
- **Depends:** T-002
- **Files:** app/src/screens/Saved.tsx, app/src/screens/Compare.tsx, app/src/screens/History.tsx, app/e2e/decide.spec.ts
- **Contract:** SCR-07, SCR-08, SCR-09
- **Test first:** "AC-05.1", "AC-05.2", "AC-05.3", "AC-05.4"; 05.2 and 05.4 run with the network off
- **Verify:** `cd app && npx playwright test -g "AC-05\."` -> 4 passed

### T-006 Rental offer
- **Goal:** calendar term picker, offer, owner accepts or rejects, booked dates blocked.
- **Covers:** AC-06.1, AC-06.2, AC-06.3
- **Depends:** T-003
- **Files:** app/src/dates.ts, app/src/screens/Offer.tsx, app/src/screens/Owner.tsx, app/e2e/offer.spec.ts
- **Contract:** SCR-10, SCR-11
- **Test first:** "AC-06.1 six-month offer waits", "AC-06.2 accept shows on both sides", "AC-06.3 one day overlap is refused"
- **Verify:** `cd app && npx playwright test -g "AC-06\."` -> 3 passed

### T-007 Protected deal
- **Goal:** four deal steps, deal log, messages, review and dispute, no fee amount.
- **Covers:** AC-07.1, AC-07.2, AC-07.3, AC-07.4, AC-07.5
- **Depends:** T-006
- **Files:** app/src/screens/Deal.tsx, app/src/screens/Messages.tsx, app/src/screens/Review.tsx, app/e2e/deal.spec.ts
- **Contract:** SCR-12, SCR-13, SCR-14
- **Test first:** "AC-07.1", "AC-07.2", "AC-07.3", "AC-07.4", "AC-07.5"
- **Verify:** `cd app && npx playwright test -g "AC-07\."` -> 5 passed

### T-008 Owner lists a property
- **Goal:** add a home or land with a map pin; dashboard with edit and feature.
- **Covers:** AC-08.1, AC-08.2, AC-08.3
- **Depends:** T-006
- **Files:** app/src/screens/AddProperty.tsx, app/src/screens/Owner.tsx, app/e2e/owner.spec.ts
- **Contract:** SCR-11, SCR-15
- **Test first:** "AC-08.1 pinned land appears in search", "AC-08.2 missing pin is named", "AC-08.3 featured badge without a price"
- **Verify:** `cd app && npx playwright test -g "AC-08\."` -> 3 passed

### T-009 Services and mortgage
- **Goal:** book one of five services; mortgage instalment.
- **Covers:** AC-09.1, AC-09.2
- **Depends:** T-003
- **Files:** app/src/mortgage.ts, app/src/screens/Services.tsx, app/src/screens/Mortgage.tsx, app/e2e/services.spec.ts
- **Contract:** SCR-16, SCR-17
- **Test first:** "AC-09.1 valuation confirms its date", "AC-09.2 instalment is 620.24"
- **Verify:** `cd app && npx playwright test -g "AC-09\."` -> 2 passed

### T-010 Showcase page
- **Goal:** the approved page as a second entry of the same build, with the running app embedded as the live demo; contact address is one setting in `app/src/config.ts`.
- **Covers:** AC-01.1, AC-01.2, AC-01.3, AC-01.4, AC-01.5
- **Depends:** T-004, T-005, T-007, T-008, T-009
- **Files:** app/showcase.html, app/src/showcase/, app/src/config.ts, app/vite.config.ts, app/e2e/showcase.spec.ts
- **Contract:** SCR-01
- **Test first:** "AC-01.1", "AC-01.2", "AC-01.3", "AC-01.4", "AC-01.5": section order, audience switch, language and direction, demo opens, demo label
- **Verify:** `cd app && npx playwright test -g "AC-01\.[1-5]"` -> 5 passed

### T-011 APK, versioning and publishing
- **Goal:** Capacitor Android project `com.sablewind.darek`; on push to `main`, tests run and Pages is published; release-please opens version pull requests; a release builds a signed `darek-<version>.apk` and attaches it.
- **Covers:** AC-01.6
- **Depends:** T-010
- **Files:** app/capacitor.config.ts, app/android/, .github/workflows/ci.yml, .github/workflows/release.yml, release-please-config.json, .release-please-manifest.json, app/e2e/release.spec.ts, README.md
- **Contract:** SCR-01; secrets `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, key alias `darek`
- **Test first:** "AC-01.6 release workflow attaches a versioned APK and the page links to it"
- **Verify:** `cd app && npx playwright test -g "AC-01\.6"` -> 1 passed, and after pushing, `gh run list --repo sablewind/darek` -> the ci and release runs succeed

### T-012 Buy listings, recommendations from verification, side panel
- **Goal:** Rent / Buy on home and search with 16 homes for sale; the feed personalised only after verification; a folding benefits and features panel on the showcase page.
- **Covers:** AC-01.7, AC-02.5, AC-03.3
- **Depends:** T-011
- **Files:** app/src/data/seed.ts, app/src/rank.ts, app/src/screens/Home.tsx, app/src/screens/Search.tsx, app/src/screens/Account.tsx, app/src/components/MapView.tsx, app/src/showcase/SidePanel.tsx, app/e2e/
- **Contract:** SCR-01, SCR-02, SCR-03, SCR-18
- **Test first:** "AC-01.7", "AC-02.5", "AC-03.3"
- **Verify:** `cd app && npx playwright test -g "AC-01\.7|AC-02\.5|AC-03\.3"` -> 4 passed

### T-013 Photo reels
- **Goal:** Homes one at a time full screen, photos moving, swipe up for the next.
- **Covers:** AC-02.6
- **Depends:** T-012
- **Files:** app/src/screens/Reels.tsx, app/src/feed.ts, app/src/screens/Home.tsx, app/src/theme.css, app/e2e/reels.spec.ts
- **Contract:** SCR-19, SCR-02
- **Test first:** "AC-02.6"
- **Verify:** `cd app && npx playwright test -g "AC-02\.6"` -> 3 passed
