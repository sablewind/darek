# Darek (دارَك)

A bilingual (Arabic and English) real-estate demo app for Jordan, built to be shown to investors and partners, with a showcase page.

**Scale:** Demo. Not included: a server or database, real accounts, payments, identity checks or AI, competitor research, a Constitution, a separate technical design, an edge-case sweep and lifecycle table, security and performance targets, per-task independent review, exploratory testing and quality indices.

Sample data ships in the app; changes stay on the device. Identity checks and payments are simulated.

## Run

    npm install
    npm run dev        # http://localhost:5173
    npm test           # unit tests
    npm run e2e        # browser tests (local Edge; PW_CHANNEL=chromium for the bundled browser)
    npm run build

`?lang=ar|en` and `?theme=light|dark` override the phone's settings.

## Publishing

`npm run build` writes two pages: `dist/index.html` (the app) and `dist/showcase.html`. Publishing renames them to `demo.html` and `index.html`, so build with `VITE_DEMO_URL=demo.html`. The contact button on the showcase appears once `CONTACT_EMAIL` in `src/config.ts` is filled in.
