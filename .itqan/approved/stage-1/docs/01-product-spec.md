---
id: product-spec
version: 3
status: approved
approved_at: 2026-12-26
depends_on: docs/input
---

# Brief: Darek (دارَك)

> **Approve this if:** these are the stories to build, the "Later" list is fine to leave out, and the stack is acceptable.

## Summary
Darek is for investors and partners to see and try a Jordanian real-estate app where seekers deal directly with verified owners. It addresses long, risky property searching by locals and foreigners. The main path: open the showcase page, try the app, find a home, send a rental offer, have the owner accept it, and follow the protected deal to handover.

## Scale
Demo. Not included at this scale: competitor research, a Constitution, a separate technical design, edge-case sweep and lifecycle table, security and performance targets, per-task independent review, exploratory testing, quality indices. Ask for a larger scale to get them.

## Roles and permissions
The app has a demo switcher so one viewer can try every role.

| Action | Visitor | Seeker | Owner |
|--------|---------|--------|-------|
| Browse, search and compare properties | yes | yes | yes |
| Save properties into groups | yes | yes | yes |
| Send a rental offer or message | no | yes | no |
| Accept or reject a rental offer | no | no | yes |
| Add or edit a property | no | no | yes |
| Book a service | no | yes | yes |
| Review or dispute a deal | no | yes | yes |

## Stack
Node 24.16, React 19.3.1, TypeScript 7.1.2, Vite 8.4.6, Tailwind CSS 4.3.5, react-router 8.5.5, Leaflet 1.9.4, Capacitor 9.2.1 (Android), Vitest 5.1.2, Playwright 1.66.1. No server: seeded data ships in the app and changes are kept on the device. The showcase page is built with the same tools and published to GitHub Pages.
Run: `npm install`, then `npm run dev`. Port 5173.

## Look
See the UX Spec.

## Seed data
about 32 properties in Amman (apartments, villas, studios, land; at least 12 for sale; some unverified), a simulated identity record for each demo person, 5 owners with ratings, 3 demo people (a local family employee, a foreign student, a tourist), 1 deal in progress, 2 finished deals, 1 open dispute, 3 rental offers (waiting, accepted, rejected), 2 favourite groups, history on at least 6 properties. Dates are relative to today.

## Features

### FEAT-01 Showcase page

#### US-01 Investor discovers Darek
Priority: P1. Source: "It is the entry point for investors and partners and gets its own design work."
Independent test: open the published page on a phone and a computer and read it top to bottom.

##### AC-01.1 Story order
WHEN a visitor opens the page, THE SYSTEM SHALL show the problem, the product, benefits per audience, features, a live demo, the business model and competitor differences, the APK download and contact, in that order.
Example: first visit -> the problem is at the top and contact is at the bottom.

##### AC-01.2 Audiences
WHEN a visitor picks Locals or Foreigners and tourists, THE SYSTEM SHALL show that audience's benefits and features.
Example: pick Foreigners and tourists -> "plan your stay before flying" appears.

##### AC-01.3 Language
WHEN a visitor switches between Arabic and English, THE SYSTEM SHALL show all page text in that language with its reading direction.
Example: tap "English" -> the page reads left to right.

##### AC-01.4 Live demo
WHEN a visitor opens the live demo, THE SYSTEM SHALL run the app in the browser without an account or installation.
Example: tap "Try the demo" -> the app's first screen appears.

##### AC-01.5 Honest label
THE SYSTEM SHALL state on the page that Darek is a demo with sample data and simulated identity checks and payments.
Example: the page -> the statement is visible near the demo and the download.

##### AC-01.6 APK download
WHEN a release is published, THE SYSTEM SHALL offer its signed APK from the page under a new version number.
Example: release 0.2.0 -> the download button gives darek-0.2.0.apk.

##### AC-01.7 Side panel
WHEN a visitor opens the side panel on the showcase page, THE SYSTEM SHALL list the benefits of each audience and the features in short lines, in the page's language, with a control that folds it away.
Example: tap "Benefits and features" -> Locals, Foreigners and tourists and the feature list appear; tap close -> the panel folds.

### FEAT-02 Find a property

#### US-02 Browse and search
Priority: P1. Source: "Map view and list view."
Independent test: as a visitor, find a two-bedroom rental and open its map.

##### AC-02.1 Phone language
WHEN the app first opens, THE SYSTEM SHALL use Arabic if the phone's language is Arabic and English otherwise, with a manual switch.
Example: phone in French -> English.

##### AC-02.2 Guest search
WHEN a visitor applies filters, THE SYSTEM SHALL show only matching properties as a list or on a map.
Example: rent + 2 bedrooms -> only two-bedroom rentals, same count in both views.

##### AC-02.3 Property page
WHEN a viewer opens a property, THE SYSTEM SHALL show photos, price, details, owner verification and a satellite view of its location.
Example: an unverified property -> it is labelled "not verified".

##### AC-02.4 Light and dark
WHILE the phone uses a dark theme, THE SYSTEM SHALL show the app in its dark theme.
Example: dark mode on -> dark background.

##### AC-02.5 Buy as well as rent
WHEN a viewer chooses Buy on the home feed or in search, THE SYSTEM SHALL show the properties for sale with their prices.
Example: tap "Buy" -> apartments, villas and land for sale appear, including two-bedroom apartments.

##### AC-02.6 Reels
WHEN a viewer opens Reels, THE SYSTEM SHALL show one home at a time full screen, its photos moving slowly with its price, title and area, and move to the next home on a swipe up.
Example: swipe up -> the next home; tap "View home" -> its property page.

#### US-03 Recommendations for my situation
Priority: P1. Source: "Directed recommendations: ranked by the user's situation." Changed by the owner: reasons are shown, but not the viewer's details or how they were read.
Independent test: switch between the demo people and compare the home feed.

##### AC-03.1 Verified account
WHEN a viewer completes the simulated Sanad or passport check, THE SYSTEM SHALL mark the account verified and allow offers and messages.
Example: visitor taps "Send offer" -> verification first, then the offer form.

##### AC-03.2 Ranked feed
WHEN the viewer's situation differs (local or foreign, student or employee or both, tourist, single or married), THE SYSTEM SHALL order the feed to suit it and show under each property why it fits, without stating what is known about the viewer.
Example: foreign student -> a furnished studio near a university ranks first with "near your university".

##### AC-03.3 Details from verification
WHEN a viewer completes verification, THE SYSTEM SHALL set their situation from the simulated Sanad or passport record without asking questions or showing what it read; before verification the feed is not personalised.
Example: Daniel verifies with a passport -> the home list now starts with a studio near a university, with its reason, and no line says what was read.

#### US-04 Ask the assistant
Priority: P1. Source: "AI chat: find properties by asking."
Independent test: tap a suggested question and open a result.

##### AC-04.1 Scripted answers
WHEN a viewer asks a supported question, THE SYSTEM SHALL reply with matching properties.
Example: "furnished studio under 300" -> property cards under 300 JOD.

##### AC-04.2 Unknown question
IF the assistant cannot match a question, THEN THE SYSTEM SHALL say so and offer suggested questions.
Example: "what is the weather" -> "I can help you find property", with three suggestions.

### FEAT-03 Decide

#### US-05 Save and compare
Priority: P1. Source: "Comparison: up to 4 properties in a table of comparison points. Works without internet."
Independent test: group three saved properties and compare them in airplane mode.

##### AC-05.1 Groups
WHEN a viewer saves a property, THE SYSTEM SHALL let them put it in a new, existing or suggested named group.
Example: save an Abdoun flat -> suggestion "Abdoun rentals".

##### AC-05.2 Compare
WHEN a viewer compares 2 to 4 properties, THE SYSTEM SHALL show their comparison points side by side, without internet.
Example: 3 flats -> price per square metre shown for each.

##### AC-05.3 Comparison limit
IF a viewer adds a fifth property, THEN THE SYSTEM SHALL refuse it and say the limit is 4.
Example: 4 chosen, add one -> "You can compare up to 4".

##### AC-05.4 Property history
WHEN a viewer opens a property's history, THE SYSTEM SHALL list its sales, rentals, services and disputes recorded in Darek, without internet.
Example: a flat rented twice -> two rental entries, newest first.

### FEAT-04 Rent and close

#### US-06 Rental calendar offer
Priority: P1. Source: "a renter picks a lease term on the calendar as an offer. The owner accepts or rejects it."
Independent test: send an offer as seeker, switch to owner, accept it.

##### AC-06.1 Send offer
WHEN a seeker picks start and end dates on the calendar, THE SYSTEM SHALL send the owner an offer for that term.
Example: 1 March to 31 August -> offer "6 months", waiting.

##### AC-06.2 Owner decides
WHEN the owner accepts or rejects an offer, THE SYSTEM SHALL update its status for both sides.
Example: accept -> seeker sees "Accepted" and the dates show as booked.

##### AC-06.3 Booked dates
IF chosen dates overlap an accepted term, THEN THE SYSTEM SHALL refuse the offer.
Example: overlap by one day -> "These dates are taken".

#### US-07 Protected deal
Priority: P1. Source: "A protected deal: agreement, documents, escrow payment, handover (all simulated)."
Independent test: take an accepted offer to handover, then review it.

##### AC-07.1 Steps
WHEN a deal step is completed, THE SYSTEM SHALL open the next of agreement, documents, escrow payment and handover.
Example: agreement signed -> documents opens.

##### AC-07.2 Transaction log
WHEN anything happens in an active deal, THE SYSTEM SHALL add it to the deal's history with its time.
Example: message sent -> new history entry.

##### AC-07.3 Messages
WHEN a seeker sends a message about a property, THE SYSTEM SHALL show it in a conversation with the owner.
Example: "Is it available?" -> it appears in the thread and a scripted reply follows.

##### AC-07.4 Review and dispute
WHEN a party to a deal submits a review or a dispute, THE SYSTEM SHALL show it with its status.
Example: dispute filed -> "Under review" in my disputes.

##### AC-07.5 No unannounced fee
THE SYSTEM SHALL show no platform fee amount while the fee is undecided.
Example: payment step -> rent and deposit, and "service fee shown before you confirm".

### FEAT-05 Own and serve

#### US-08 Owner lists a property
Priority: P1. Source: "when adding a property or land, the owner pins it on the map."
Independent test: add a plot of land and find it in search.

##### AC-08.1 Add with pin
WHEN an owner submits details, photos, price and a map pin, THE SYSTEM SHALL publish the property with a satellite view of the pinned spot.
Example: land in Dabouq -> it appears in search and on the map.

##### AC-08.2 Missing fields
IF a required detail or the pin is missing, THEN THE SYSTEM SHALL refuse to publish and name what is missing.
Example: no pin -> "Place the property on the map".

##### AC-08.3 Manage listings
WHEN an owner opens their dashboard, THE SYSTEM SHALL list their properties and offers and allow editing and featuring a property.
Example: feature a flat -> it shows a "Featured" badge, with no price shown.

#### US-09 Book property services
Priority: P1. Source: "Services: property valuation, pre-purchase inspection, photography and reels, legal and conveyancing, moving and relocation, mortgage calculator."
Independent test: book a valuation and calculate a mortgage.

##### AC-09.1 Book a service
WHEN a user books one of the five services, THE SYSTEM SHALL confirm the request with its date.
Example: valuation, next Tuesday -> confirmation with that date.

##### AC-09.2 Mortgage
WHEN a user enters price, down payment, rate and years, THE SYSTEM SHALL show the monthly instalment.
Example: 100,000 JOD, 20,000 down, 7% a year, 20 years -> 620.24 JOD a month.

## Later
- Filmed or uploaded video in reels (reels move the listing photos)
- Hotels and broker accounts
- Google and Apple sign-in
- iOS app
- Real accounts, payments, identity checks and AI
- Notification centre, help centre and safety pages
- Sharing a property and recently viewed
- Automatic translation beyond Arabic and English

## Assumptions
A-01, A-02, A-03. Each is in `.itqan/ASSUMPTIONS.md` with its consequence for users.
