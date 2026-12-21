import { test, expect } from '@playwright/test';

test('POST /users/add creates a user', async ({ request }) => {
  const payload = { firstName: 'Kenny', lastName: 'QA', age: 28 };

  const response = await request.post('https://dummyjson.com/users/add', {
    data: payload,
  });

  expect(response.status()).toBe(201);

  const body = await response.json();
  expect(body.firstName).toBe(payload.firstName);
  expect(body.lastName).toBe(payload.lastName);
  expect(body).toHaveProperty('id');
});