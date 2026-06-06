# QA Automation – Practice Software Testing

This is my solution to Halo's QA automation challenge. I picked a handful of the
most important flows on [Practice Software Testing](https://practicesoftwaretesting.com)
(the "Toolshop" demo shop) and automated them on two levels: through the browser, the
way a real customer would use the site, and directly against the site's REST API.

I used **WebdriverIO + Cucumber + TypeScript**, which is the stack mentioned in the
brief. Cucumber lets the scenarios read close to plain English (the `Given/When/Then`
files), so anyone on the team can tell what's being tested without reading the code,
and TypeScript keeps the implementation honest with types and autocompletion.

## What I tested, and why

You can never automate everything, so the real skill is choosing well. I went with a
risk-based approach: automate the flows that hurt the most when they break, and the
ones customers hit constantly. For an online store that's basically two things, being
able to **log in** and being able to **find products**, so that's where I spent the
effort. There's no point writing twenty tests for edge cases if the login is broken.

For each flow I covered the happy path *and* a failure case, because in my experience
bugs tend to hide in the error handling rather than the success path. A login test that
only checks the valid login isn't telling you much.

I also tested login on both layers on purpose. The API test tells me the backend
contract is correct (right status codes, returns a token). The UI test tells me a real
person can actually do it in the browser. If the UI test fails but the API test passes,
I already know the problem is in the front end and not the server, which saves a lot of
time when something breaks.

### UI tests (run in a real Chrome window)

- **Login** – `features/login.feature`
  - A registered customer logs in with valid credentials and lands on their account.
  - Logging in with a wrong password keeps you on the page and shows the error message.
- **Product search** – `features/search.feature`
  - Searching for a product that exists returns matching results.
  - Searching for something that doesn't exist returns an empty result set.

### API tests (HTTP only, no browser needed)

- **Authentication** – `features/api-auth.feature`
  - Valid credentials return `200` and an access token.
  - Invalid credentials return `401`.
- **Products** – `features/api-products.feature`
  - A search with matches returns `200` and a non-empty list.
  - A search with no matches returns `200` and an empty list.

## How it's put together

A quick tour of what happens when a test runs, using the login test as an example:

1. The `.feature` file describes the scenario in Gherkin (`When I log in with email "..."`).
2. The matching step in `step-definitions/` is the glue. It reads the values from the
   sentence and calls the page object.
3. The page object (`login.page.ts`) knows *how* to do it on that specific page, the
   selectors for the fields and the click. WebdriverIO turns that into real actions in Chrome.
4. The `Then` step checks the outcome, either the redirect to the account area or the
   error message.

```
features/
├── login.feature            # UI scenarios (Gherkin)
├── search.feature
├── api-auth.feature         # API scenarios (Gherkin)
├── api-products.feature
├── pageobjects/             # one class per page (UI only)
│   ├── page.ts              # base page: opens a URL
│   ├── login.page.ts
│   └── home.page.ts
├── step-definitions/        # connects the Gherkin sentences to code
│   ├── login.steps.ts
│   ├── search.steps.ts
│   └── api.steps.ts
└── support/
    └── api-client.ts        # the axios instance used by the API tests
wdio.conf.ts                 # WebdriverIO configuration
```

I used the **Page Object Model** for the UI tests. Each page is a class that holds its
selectors and the actions you can do on it. The point is maintainability: if the site
moves a button tomorrow, I fix it in one file instead of hunting through every test that
clicks it. The selectors lean on the `data-test` attributes the site exposes (for example
`[data-test="email"]`), which are meant for automation and don't break when the styling
changes, unlike CSS classes or brittle XPaths.

The API tests don't need any of that. They use a small axios client in
`support/api-client.ts` configured with `validateStatus: () => true`, so a `401` comes
back as a normal response I can assert on instead of axios throwing an error. Each test
fires the request, stores the response, and the following steps check the status code,
the token, or the products list.

Scenarios are tagged `@ui` and `@api`, which is what lets the npm scripts below run
each layer on its own.

## Running it

You'll need **Node.js 18+** and **Google Chrome** installed. WebdriverIO downloads the
matching Chromedriver on its own, so there's nothing else to set up.

```bash
npm install        # install dependencies

npm test           # run everything (UI + API)
npm run test:ui    # only the browser tests
npm run test:api   # only the API tests
```

The tests use the public demo account the site provides:
`customer@practicesoftwaretesting.com` / `welcome01`.

## A few things worth knowing

**Waiting, not sleeping.** The site is a single-page app, so after a search the products
render a moment after the request comes back. Instead of a fixed `sleep` (which is either
too short and flaky or too long and slow), the tests wait for the actual condition, the
product grid showing up or the search finishing, and only then assert. While building
this I did hit a flaky search test under parallel runs; it turned out to be a timing issue
from several browsers competing for CPU, and bumping the waits to a sane timeout sorted it.

**Screenshots on failure.** There's an `afterStep` hook in `wdio.conf.ts` that drops a
screenshot into `./screenshots/` whenever a step fails, so when something breaks (locally
or in CI) you've got the picture of the exact moment instead of having to reproduce it.

**It talks to a live site.** Everything runs against the real Practice Software Testing
site, which sits behind Cloudflare. That's great for a self-contained demo, but it does
mean the suite depends on that site being up and not rate-limiting you. In a real project
I'd point these at a controlled test environment.

**Where I'd take it next.** The obvious additions are the full checkout flow, registration
and cart management. I'd also split the API tests into their own browser-less config (right
now they spin up Chrome even though they don't use it) and wire the whole thing into CI.
