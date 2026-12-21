# Playwright-API

API tests written with Playwright Test in JavaScript and TypeScript, run against the public [DummyJSON](https://dummyjson.com) REST API.

## What's covered

- **Requests:** GET, POST and DELETE
- **Authentication:** logging in and sending a bearer token
- **Request chaining:** using data from one response in the next call
- **Data-driven tests:** generating tests from arrays of inputs
- **Negative testing:** a 404 for a user that doesn't exist
- **Assertions:** status codes, response properties and data types

## Project structure

| File in `tests/api/` | What it tests |
| --- | --- |
| `api.add.userloop.spec.js` | Creates several users from a data array |
| `api.auth.token.spec.js` | Shares one login token through `beforeAll` |
| `api.getuser.spec.ts` | Fetches a user and checks the response fields |
| `api.tests.spec.js` | GET, POST and a chained login, create and delete flow |
| `chained.spec.ts` | Logs in, then reads the current user with the token |
| `create-user.spec.ts` | Creates a user and verifies the returned data |
| `data-driven.spec.ts` | Checks expected status codes for several user IDs |
| `test-user.spec.ts` | Fetches a user and checks the response fields |

## Getting started

Requires [Node.js](https://nodejs.org).

```bash
git clone https://github.com/kn215/Playwright-API.git
cd Playwright-API
npm ci
```

## Running the tests

```bash
# All tests
npx playwright test

# One file
npx playwright test tests/api/chained.spec.ts

# With an HTML report
npx playwright test --reporter=html
npx playwright show-report
```

These are API tests, so no browser install is needed.

## Notes

- DummyJSON simulates writes: created and deleted records aren't saved on the server.
- The login credentials in the tests are DummyJSON's public demo account.