# Vision: Darek (دارَك)

Owner: Sablewind. Written 2026-12-25 from the owner's feature list and value propositions, an interactive prototype and a Figma design.

## Goal

Win investors and partners. Version one is a convincing demo, not a working service. The showcase page is where they first meet Darek, so its look and structure matter as much as the app.

## The problem

Finding a home or property in Jordan is long, random searching. Listings can be fake or misleading, owners are hard to verify, fees appear late, and foreigners do not know local laws or areas.

## The product

Darek is an Android app, in Arabic and English, that connects seekers directly with property owners. It acts as a trusted third party from search to handover. Version one uses mock data only.

## Who it is for

**Locals** (buyers, sellers, renters and land owners):
- A safe space, free from fraud, where deals are protected and facilitated by the app.
- Fast, relevant search instead of long, random hunting.
- Direct, protected access to owners, with the app handling the closing process end to end.

**Foreigners and tourists** (students, expatriate employees, visitors):
- Vetted rentals that protect them from people who exploit unfamiliarity with local laws.
- An easy way to find the cheapest housing that fits their budget, in the areas where they plan to spend time.
- A real-estate "tour guide" from the first moment, with no need to vet who they are dealing with.
- Trip planning before flying to Jordan: which areas suit them, whether housing is available, advance rental booking, and whether the budget needs adjusting.

## Features the owner listed

1. **Rental calendar:** a renter picks a lease term on the calendar as an offer. The owner accepts or rejects it.
2. **Language:** Arabic and English, taken from the phone's language, with a manual switch.
3. **Comparison:** up to 4 properties in a table of comparison points. Works without internet.
4. **Property history:** past sales and purchases, services requested and disputes raised through the app, per property. Works without internet.
5. **Transaction history:** everything that happens while a transaction is active is logged for later review.
6. **AI chat:** find properties by asking. Replies are scripted in version one.
7. **Services:** property valuation, pre-purchase inspection, photography and reels, legal and conveyancing, moving and relocation, mortgage calculator.
8. **Favourite groups:** named groups, created by hand or suggested by the app.
9. **Directed recommendations:** ranked by the user's situation (local or foreign; student, employee or both; tourist; single or married), with the reasons shown.
10. **Map view and list view.**
11. **Satellite view:** when adding a property or land, the owner pins it on the map. The listing shows a satellite view of that spot.

## Core flows carried over from the prototype and design

- Guest browsing without an account, search and filters, listing details and photos.
- Account creation and identity verification (simulated): Sanad for locals, passport for foreigners.
- Adding, editing and featuring a listing, and the seller's dashboard.
- Messaging between seeker and owner.
- A protected deal: agreement, documents, escrow payment, handover (all simulated).
- Reviews, filing and tracking a dispute, notifications, support and safety pages.

## Not in version one

Hotels, broker accounts, the reels video feed, Google and Apple sign-in, iOS, a real backend, real payments and real identity checks.

## Open business decisions

The platform fee and the featured-listing price are not decided. Each is a single setting, and no number is shown until it is decided.

## Design direction

The owner gives full freedom over UI and UX, including departing from the references. It must be comfortable to use, catch attention, and match the best in the industry.

## Delivery

- Repository `sablewind/darek` (public). Android app ID `com.sablewind.darek`.
- GitHub Actions: automatic versioning, and a signed APK attached to each release.
- A live showcase page (GitHub Pages), Arabic and English. It is the entry point for investors and partners and gets its own design work. It tells the story in order: the problem, what Darek does, benefits and features for locals and for foreigners and tourists, a live demo to try, the business model and how Darek differs from competitors, the APK download, and how to get in touch. It says clearly that this is a demo with mock data, and it states no traction or market figures without a source.
- The owner asked for these publishing steps. They are part of the product.
- Preferred stack, to be confirmed in technical design: React, packaged for Android with Capacitor.
