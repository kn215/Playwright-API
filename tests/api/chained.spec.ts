import { test, expect } from '@playwright/test';

test('login then read the current user with the token', async ({ request }) => {
  // Step 1: login
  const loginRes = await request.post('https://dummyjson.com/auth/login', {
    data: { username: 'emilys', password: 'emilyspass' },
  });
  expect(loginRes.status()).toBe(200);
  const login = await loginRes.json();
  const token = login.accessToken;

  // Step 2: use the token from step 1
  const meRes = await request.get('https://dummyjson.com/auth/me', {
    headers: { Authorization: `Bearer ${token}` },
  });
  expect(meRes.status()).toBe(200);

  const me = await meRes.json();
  expect(me.username).toBe('emilys');
  expect(me.id).toBe(login.id);
});