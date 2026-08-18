# NZ Herald – Playwright E2E Tests

End-to-end tests for [nzherald.co.nz](https://www.nzherald.co.nz), covering the site's main
user-facing functionality: homepage load, header navigation, search, article viewing, the
mobile hamburger menu, and the Subscribe / Sign In entry points.

## Setup

```bash
npm install
npx playwright install chromium
```

## Running tests

```bash
npm test              # run all tests, headless
npm run test:headed   # run with a visible browser
npm run test:ui       # Playwright's interactive UI mode (best for debugging)
npm run report         # open the HTML report from the last run
```

Run a single file or project:

```bash
npx playwright test tests/search.spec.ts
npx playwright test --project=chromium
npx playwright test --project="Mobile Chrome"
```

## Project structure

```
playwright.config.ts   # baseURL, projects (Desktop Chrome + Mobile Chrome), reporter
pages/                  # Page Object Model — one class per page/component
  HomePage.ts
  SearchOverlay.ts
  MobileMenu.ts
  ArticlePage.ts
tests/
  fixtures.ts           # shared `test`/`expect` — blocks ad/tracking requests
  homepage.spec.ts
  navigation.spec.ts
  search.spec.ts
  article.spec.ts
  subscribe-signin.spec.ts
  mobile-menu.spec.ts
```

## Notes

- **Live site, not a mock.** Tests run against the real production site, so content
  (headlines, article URLs) changes constantly. Tests avoid hardcoding article titles/URLs
  where possible, instead discovering a real headline link on the page at run time.
- **Ad blocking.** `tests/fixtures.ts` aborts requests to known ad/tracking hosts (Google
  Vignette/doubleclick, Taboola, Outbrain, etc.). Without this, interstitial ads can hijack
  clicks and navigation mid-test. All specs import `test`/`expect` from `./fixtures` rather
  than `@playwright/test` directly — keep doing that in any new spec.
- **Mobile Chrome project** emulates a phone viewport where the hamburger menu is the
  primary nav; `mobile-menu.spec.ts` also force-sets its own viewport so it behaves the same
  under the desktop `chromium` project.
