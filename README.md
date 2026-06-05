# Halo QA Automation Test

End-to-end and API test automation for [Practice Software Testing](https://practicesoftwaretesting.com)
(the "Toolshop" demo store), built as part of the Halo Media QA Automation challenge.

The suite covers two layers of the same application:

- **UI (E2E)** tests that drive a real Chrome browser through the user-facing flows.
- **API** tests that hit the public REST backend (`https://api.practicesoftwaretesting.com`) directly.

## Tech stack

| Tool | Purpose |
| --- | --- |
| [WebdriverIO 9](https://webdriver.io) | Browser automation / test runner |
| [Cucumber](https://cucumber.io) (`@wdio/cucumber-framework`) | BDD layer — scenarios written in Gherkin |
| TypeScript | Test code |
| [axios](https://axios-http.com) | HTTP client for the API tests |
| Page Object Model | UI structure / maintainability |

WebdriverIO + Cucumber was chosen because it is the stack Halo prefers, and because the
Gherkin layer keeps scenarios readable for non-technical stakeholders while the Page Object
Model keeps the implementation maintainable.

## Why this application

`practicesoftwaretesting.com` is a stable demo store designed for automation practice.
Two things made it a good fit:

1. Its UI exposes stable `data-test` attributes, so selectors don't break when styles change.
2. It ships a documented public REST API, which let me test the **same product** at both the
   UI and API layers — a more complete picture of quality than UI alone.

## Scenarios and why they were selected

Selection is **risk-based**: I automated the critical paths of an e-commerce site —
authentication and product discovery — and covered both the happy path and the negative path
for each. Login is also tested at the API level to show the difference between validating the
backend contract and validating the user experience.

### UI

- **Login** (`features/login.feature`)
  - A registered customer can log in with valid credentials.
  - Login fails with invalid credentials (error message shown).
- **Product search** (`features/search.feature`)
  - Searching for an existing product returns matching results.
  - Searching for a non-existent product returns no results.

### API

- **Authentication** (`features/api-auth.feature`)
  - Valid credentials return `200` and an access token.
  - Invalid credentials return `401`.
- **Products** (`features/api-products.feature`)
  - Searching for an existing product returns `200` and matching results.
  - Searching for a non-existent product returns `200` and an empty list.

## Project structure

```
features/
├── login.feature            # UI scenarios (Gherkin)
├── search.feature
├── api-auth.feature         # API scenarios (Gherkin)
├── api-products.feature
├── pageobjects/             # Page Object Model (UI only)
│   ├── page.ts              # base page (open)
│   ├── login.page.ts
│   └── home.page.ts
├── step-definitions/        # glue between Gherkin and code
│   ├── login.steps.ts
│   ├── search.steps.ts
│   └── api.steps.ts
└── support/
    └── api-client.ts        # axios instance for the API layer
wdio.conf.ts                 # WebdriverIO configuration
```

Scenarios are tagged `@ui` and `@api` so each layer can be run independently.

## Prerequisites

- Node.js 18+
- Google Chrome installed (the matching Chromedriver is resolved automatically by WebdriverIO)

## Setup

```bash
npm install
```

## Running the tests

```bash
# Run everything (UI + API)
npm test

# Run only the UI (browser) tests
npm run test:ui

# Run only the API tests
npm run test:api
```

The credentials used are the public demo account provided by the site:
`customer@practicesoftwaretesting.com` / `welcome01`.

## Notes and possible improvements

- On any failing step, a screenshot is automatically saved to `./screenshots` (via an `afterStep`
  hook in `wdio.conf.ts`) to make debugging failures easier.
- The UI search waits for the product grid to finish rendering (rather than using fixed sleeps),
  which keeps the tests reliable against the single-page application.
- The API specs currently launch a browser session because they run inside the same
  WebdriverIO runner. A natural next step would be to split them into a separate, browser-less
  configuration to make the API suite even faster.
- Further candidates for automation: full checkout flow, registration, and cart management.
