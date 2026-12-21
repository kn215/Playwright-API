const { test, expect } = require('@playwright/test');

const users = [
  { firstName: 'Mike', lastName: 'McDaniel', age: 29 },
  { firstName: 'Jalil', lastName: 'Okafor', age: 34 },
  { firstName: 'Steve', lastName: 'Perry', age: 41 },
];

for (const u of users) {
  test(`Create user ${u.firstName}`, async ({ request }) => {
    const res = await request.post('https://dummyjson.com/users/add', { data: u });
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body).toHaveProperty('id');
    expect(body.firstName).toBe(u.firstName);
  });
}

