# Darek app

- Specs in `../docs/` are approved and read-only. The mockups in `../docs/02-ux/mockups/` are the design; match them.
- Versions in `package.json` are pinned by the Product Spec; do not change them silently.
- Every visible string comes in both languages through `t(en, ar)`; Arabic uses Western digits.
- Never show a platform fee or featured price as a number.
- Unit tests sit next to the code (`src/**/*.test.ts`); browser tests in `e2e/`, with the acceptance criterion id in the title.
- `src/theme.css` colours mirror `../docs/02-ux/tokens.json`.
- Commit subjects are Conventional Commits (`feat:`, `fix:`); release-please builds the version and changelog from them.
