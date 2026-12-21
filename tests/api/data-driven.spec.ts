import { test, expect } from '@playwright/test';

const cases = [
  { id: 2, expectedStatus: 200, label: 'existing user' },
  { id: 9999, expectedStatus: 404, label: 'missing user' },
  { id: 1, expectedStatus: 200, label: 'first user' },
];

for (const c of cases) {
  test(`GET /users/${c.id} (${c.label}) returns ${c.expectedStatus}`, async ({ request }) => {
    const response = await request.get(`https://dummyjson.com/users/${c.id}`);
    expect(response.status()).toBe(c.expectedStatus);
  });
}