---
id: ux-spec
version: 1
status: approved
approved_at: 2026-12-26
depends_on: docs/01-product-spec.md
---

# UX Spec (lite): Darek (دارَك)

> **Approve this if:** the look suits the product and the screens below cover every story. Mockups are in `docs/02-ux/mockups/` (add `?lang=ar` or `?theme=dark`).

## Design system
**Decision:** Darek's own small component set in React with Tailwind, driven by `tokens.json`, with native controls for forms. App: one column, bottom bar with five destinations, one primary action per screen. Not researched at this scale.

## Visual direction
- **Mode:** Operate for the app; Persuade for the showcase page.
- **Subject inventory:** Amman limestone facades; arched windows; the title deed; basin and plot numbers on land-registry sheets; house keys; the city's hills at sunset.
- **Palette:** Ground #EFF2F1 (stone mist), Ink #0E2327, Primary #0B5C63 (deep teal, actions), Seal #F2B544 (sun on stone, verification and highlight only), Night #0A2529 (showcase bands).
- **Type:** Alexandria for headings and prices; Readex Pro for text. Both cover Arabic and Latin. App sizes 14, 16, 18, 22, 28; page headline up to 72.
- **Signature element:** the plot mark, a land-registry sketch with a plot number, shown wherever ownership is verified, and the parcel map behind the showcase headline.
- **Principles:** verification is visible; photos lead; one primary action; Arabic is designed, not mirrored afterwards; nothing claims to be live.
Contrast: #0E2327 on #EFF2F1 = 14.47
Contrast: #0E2327 on #FFFFFF = 16.30
Contrast: #475D61 on #EFF2F1 = 6.20
Contrast: #475D61 on #FFFFFF = 6.99
Contrast: #FFFFFF on #0B5C63 = 7.71
Contrast: #0B5C63 on #EFF2F1 = 6.84
Contrast: #0E2327 on #F2B544 = 8.90
Contrast: #A9342A on #FFFFFF = 6.54
Contrast: #EAF2F1 on #0A2529 = 14.10
Contrast: #B5CCCB on #0A2529 = 9.52
Contrast: #E9F1EF on #0A1A1D = 15.52
Contrast: #A3B9B8 on #12282C = 7.46
Contrast: #06181B on #63CDD1 = 9.69
- **Design critique:** one round, 3.4 of 5 (revise). Hierarchy 4, typography 4, colour 3, spacing 3, consistency 4, fit and character 3, polish 3. Then fixed: full-height hero with a whole phone, plot mark attached to it, real street and satellite maps, earnings shown along the four-step path, screen crops instead of a six-cell box, partner types at the close, compare header inside the table, ink hearts, Western digits in both languages, fuller Services, review and history screens. Not re-scored. Still open: no contact address (A-01); feature phones are not cropped to detail.

## Screens

### SCR-01 Showcase page
- **Purpose:** Investor or partner discovers Darek
- **Serves:** AC-01.1, AC-01.2, AC-01.3, AC-01.4, AC-01.5, AC-01.6
- **Shows:** Problem, product path, audiences, features, live demo, business model, comparison, download, contact
- **Actions:** Switch language (AC-01.3); pick audience (AC-01.2); try demo (AC-01.4); download APK (AC-01.6)
- **States:** Empty: one sentence and the next action. Loading: content is on the device; a map shows its tint while tiles load. Error: say what failed and how to retry. Success: Arabic and English; desktop and phone. Contact button hidden until an address is supplied (A-01). The demo label sits by the demo and the download (AC-01.5).
- **Mockup:** docs/02-ux/mockups/SCR-01.html

### SCR-02 Home
- **Purpose:** Ranked feed
- **Serves:** AC-02.1, AC-02.4, AC-03.2
- **Shows:** Viewer situation, photo, price, title, details, verification, reason
- **Actions:** Open property; save; change viewer; open assistant
- **States:** Empty: one sentence and the next action. Loading: content is on the device; a map shows its tint while tiles load. Error: say what failed and how to retry. Success: Reason line on every card.
- **Mockup:** docs/02-ux/mockups/SCR-02.html

### SCR-03 Search
- **Purpose:** Find by filters on list or map
- **Serves:** AC-02.2
- **Shows:** Area, filters, result count, list or map, pins
- **Actions:** Toggle filter; switch list and map; open result
- **States:** Empty: one sentence and the next action. Loading: content is on the device; a map shows its tint while tiles load. Error: say what failed and how to retry. Success: Count is the same in both views.
- **Mockup:** docs/02-ux/mockups/SCR-03.html

### SCR-04 Property
- **Purpose:** Everything needed to decide
- **Serves:** AC-02.3
- **Shows:** Photos, price, details, ownership plot, owner and rating, satellite view
- **Actions:** Send offer (AC-06.1); message; history; compare
- **States:** Empty: one sentence and the next action. Loading: content is on the device; a map shows its tint while tiles load. Error: say what failed and how to retry. Success: Unverified properties show the dashed 'Not verified yet' label.
- **Mockup:** docs/02-ux/mockups/SCR-04.html

### SCR-05 Verification
- **Purpose:** Simulated identity check
- **Serves:** AC-03.1
- **Shows:** Local or visitor, ID field
- **Actions:** Continue
- **States:** Empty: one sentence and the next action. Loading: content is on the device; a map shows its tint while tiles load. Error: say what failed and how to retry. Success: Returns to the action that asked for it.
- **Mockup:** docs/02-ux/mockups/SCR-05.html

### SCR-06 Assistant
- **Purpose:** Ask in words
- **Serves:** AC-04.1, AC-04.2
- **Shows:** Messages, matching property cards, suggestions
- **Actions:** Send; tap suggestion; open result
- **States:** Empty: one sentence and the next action. Loading: content is on the device; a map shows its tint while tiles load. Error: Unmatched question: say what it can do and show three suggestions. Success: Unmatched question: say what it can do and show three suggestions.
- **Mockup:** docs/02-ux/mockups/SCR-06.html

### SCR-07 Saved
- **Purpose:** Groups
- **Serves:** AC-05.1
- **Shows:** Groups with cover photos and counts, suggested group
- **Actions:** New group; accept suggestion; compare
- **States:** Empty: Empty group list invites saving from search. Loading: content is on the device; a map shows its tint while tiles load. Error: say what failed and how to retry. Success: Empty group list invites saving from search.
- **Mockup:** docs/02-ux/mockups/SCR-07.html

### SCR-08 Compare
- **Purpose:** Up to four side by side
- **Serves:** AC-05.2, AC-05.3
- **Shows:** Rent, area, price per m², bedrooms, floor, furnished, verified
- **Actions:** Add or remove property
- **States:** Empty: one sentence and the next action. Loading: content is on the device; a map shows its tint while tiles load. Error: A fifth property shows 'You can compare up to 4'. Success: A fifth property shows 'You can compare up to 4'.
- **Mockup:** docs/02-ux/mockups/SCR-08.html

### SCR-09 History
- **Purpose:** What happened to a property
- **Serves:** AC-05.4
- **Shows:** Sales, rentals, services, disputes with dates
- **Actions:** Back
- **States:** Empty: No events: 'Nothing recorded in Darek yet'. Loading: content is on the device; a map shows its tint while tiles load. Error: say what failed and how to retry. Success: No events: 'Nothing recorded in Darek yet'.
- **Mockup:** docs/02-ux/mockups/SCR-09.html

### SCR-10 Offer calendar
- **Purpose:** Pick a lease term
- **Serves:** AC-06.1, AC-06.3
- **Shows:** Term presets, month, booked days, rent, deposit
- **Actions:** Pick dates; send offer
- **States:** Empty: one sentence and the next action. Loading: content is on the device; a map shows its tint while tiles load. Error: Overlap shows 'These dates are taken'. Success: Overlap shows 'These dates are taken'.
- **Mockup:** docs/02-ux/mockups/SCR-10.html

### SCR-11 Owner dashboard
- **Purpose:** Decide offers, manage listings
- **Serves:** AC-06.2, AC-08.3
- **Shows:** Offers with verified seeker, own properties, offer counts
- **Actions:** Accept; reject; feature; add
- **States:** Empty: one sentence and the next action. Loading: content is on the device; a map shows its tint while tiles load. Error: say what failed and how to retry. Success: Featuring shows a badge and no price.
- **Mockup:** docs/02-ux/mockups/SCR-11.html

### SCR-12 Deal
- **Purpose:** Protected steps and log
- **Serves:** AC-07.1, AC-07.2, AC-07.5
- **Shows:** Four steps, amounts held, log with times
- **Actions:** Complete current step; review or report
- **States:** Empty: one sentence and the next action. Loading: content is on the device; a map shows its tint while tiles load. Error: say what failed and how to retry. Success: No platform fee amount is shown.
- **Mockup:** docs/02-ux/mockups/SCR-12.html

### SCR-13 Messages
- **Purpose:** Talk to the owner
- **Serves:** AC-07.3
- **Shows:** Thread with scripted replies
- **Actions:** Send
- **States:** Empty: Empty thread suggests a first question. Loading: content is on the device; a map shows its tint while tiles load. Error: say what failed and how to retry. Success: Empty thread suggests a first question.
- **Mockup:** docs/02-ux/mockups/SCR-13.html

### SCR-14 Review and dispute
- **Purpose:** After the deal
- **Serves:** AC-07.4
- **Shows:** Stars, comment, my disputes with status
- **Actions:** Publish review; file report
- **States:** Empty: one sentence and the next action. Loading: content is on the device; a map shows its tint while tiles load. Error: Missing stars or text is named next to the field. Success: Missing stars or text is named next to the field.
- **Mockup:** docs/02-ux/mockups/SCR-14.html

### SCR-15 Add property
- **Purpose:** Publish with a map pin
- **Serves:** AC-08.1, AC-08.2
- **Shows:** Type, area, price, photos, map pin
- **Actions:** Pin; publish
- **States:** Empty: one sentence and the next action. Loading: content is on the device; a map shows its tint while tiles load. Error: Missing fields are named together next to each field. Success: Missing fields are named together next to each field.
- **Mockup:** docs/02-ux/mockups/SCR-15.html

### SCR-16 Services
- **Purpose:** Book one of five
- **Serves:** AC-09.1
- **Shows:** Services, visit date
- **Actions:** Book; open calculator
- **States:** Empty: one sentence and the next action. Loading: content is on the device; a map shows its tint while tiles load. Error: say what failed and how to retry. Success: Confirmation repeats service and date.
- **Mockup:** docs/02-ux/mockups/SCR-16.html

### SCR-17 Mortgage
- **Purpose:** Monthly instalment
- **Serves:** AC-09.2
- **Shows:** Price, down payment, rate, years, instalment
- **Actions:** Edit values
- **States:** Empty: one sentence and the next action. Loading: content is on the device; a map shows its tint while tiles load. Error: Down payment above price is refused. Success: Down payment above price is refused.
- **Mockup:** docs/02-ux/mockups/SCR-17.html

### SCR-18 Account
- **Purpose:** Demo person and language
- **Serves:** AC-02.1, AC-03.2
- **Shows:** Three demo people, language
- **Actions:** Switch; open services
- **States:** Empty: one sentence and the next action. Loading: content is on the device; a map shows its tint while tiles load. Error: say what failed and how to retry. Success: Switching person re-ranks the feed.
- **Mockup:** docs/02-ux/mockups/SCR-18.html

### SCR-19 Reels
- **Purpose:** Browse homes one at a time, full screen
- **Serves:** AC-02.6
- **Shows:** Photos, price, title, area, verification, featured label, reason
- **Actions:** Swipe up for the next; tap to pause; View home; Save; Back
- **States:** Empty: not possible, the demo always has homes. Loading: the dark ground shows while a photo loads. Error: none. Success: photos move; with reduced motion they stay still until tapped.
- **Mockup:** docs/02-ux/mockups/SCR-19.html

## Non-UI acceptance criteria
none

## Change in version 2
Approved brief changes (AC-01.7, AC-02.5, AC-03.3). The built screens replace the mockups for these points.
- SCR-01: a pill tab at the page's end corner opens a folding side panel with each audience's benefits and the feature list.
- SCR-02: a Rent / Buy switch replaces the "For <person>" banner. Reasons under each home appear only after verification.
- SCR-03: a Rent / Buy switch replaces the Rent chip; the map zooms to show every result.
- SCR-18: "Change your situation" is removed.
