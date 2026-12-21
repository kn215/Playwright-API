import { test, expect} from '@playwright/test';

test('Get /users/2 returns the expected user', async ({request}) => {
    const response = await request.get('https://dummyjson.com/users/2');

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toHaveProperty('id', 2);
    expect(body.email).toContain('@');
    expect( typeof body.firstName).toBe('string');
});