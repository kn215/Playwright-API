const { test, expect } = require('@playwright/test');
const { create } = require('node:domain');

test('GET user details', async ({ request }) => {
  const response = await request.get('https://dummyjson.com/users/2');
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body).toHaveProperty('email');
});

test('POST create user', async ({ request }) => {
  const response = await request.post('https://dummyjson.com/users/add', {
    data: { firstName: 'John', lastName: 'Doe', age: 30 },
  });
  expect(response.status()).toBe(201);

  const body = await response.json();
  expect(body).toHaveProperty('id');
});

test('Chain API calls with auth token', async ({ request }) => {
  // 1. Login to get a token
  const loginRes = await request.post('https://dummyjson.com/auth/login', {
    data: { username: 'emilys', password: 'emilyspass' },
  });
  expect(loginRes.status()).toBe(200);
  const { accessToken } = await loginRes.json();

  // 2. Use token on endpoint
  const meRes = await request.get('https://dummyjson.com/auth/me', {
    headers: { Authorization : `Bearer ${accessToken}`},
  });
  expect(meRes.status()).toBe(200);
  const me = await meRes.json();
  expect(me.username).toBe('emilys');

  //Create a user
  const createRes = await request.post('https://dummyjson.com/users/add', {
    data: { firstName: 'Sam', lastName: 'Test'},
  });
expect(createRes.status()).toBe(201);
const created = await createRes.json();
expect(created).toHaveProperty('id');

// 4. Cleanup ID captured in #2
const delRes = await request.delete(`https://dummyjson.com/users/${me.id}`, {
  headers: { Authorization: `Bearer $(accessToken)`},
});
expect(delRes.status()).toBe(200);
const deleted = await delRes.json();
expect(deleted.isDeleted).toBe(true);
});