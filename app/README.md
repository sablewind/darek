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

Pushing to `main` runs the tests and publishes GitHub Pages. `npm run build:pages` does the same build locally: the showcase becomes `index.html` and the app `demo.html`. The contact button on the showcase appears once `CONTACT_EMAIL` in `src/config.ts` is filled in.

## Releases and the APK

release-please keeps a version pull request open from the `feat:` and `fix:` commits on `main`. Merging it creates the release, builds the signed APK and attaches it as `darek-<version>.apk`. The version comes from `package.json`; Android's version number is derived from it.

The repository needs:

- secrets `KEYSTORE_BASE64` (a PKCS12 keystore, base64) and `KEYSTORE_PASSWORD`, key alias `darek`;
- Pages set to publish from GitHub Actions;
- "Allow GitHub Actions to create and approve pull requests" switched on.

To build the Android app locally you need JDK 21 and the Android SDK: `npm run build && npx cap sync android`, then `./gradlew assembleDebug` in `android/`.
