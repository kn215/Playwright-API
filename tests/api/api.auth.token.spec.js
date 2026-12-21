const { test, expect } = require('@playwright/test');

let token;

test.beforeAll(async ({ request }) => {
  const loginRes = await request.post('https://dummyjson.com/auth/login', {
    data: { username: 'emilys', password: 'emilyspass' },
  });
  token = (await loginRes.json()).accessToken;
});

test('Read profile with shared token', async ({ request }) => {
  const res = await request.get('https://dummyjson.com/auth/me', {
    headers: { Authorization: `Bearer ${token}` },
  });
  
  expect(res.status()).toBe(200);
});