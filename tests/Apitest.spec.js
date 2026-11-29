import { test, expect } from '@playwright/test';

test.only('test get', async ({ request }) => {
    const res = await request.get('https://reqres.in/api/users?page=2')
    console.log(await res.json())
    console.log('status', await res.status())
    expect(res.status()).toBe(200)
});

test('test post', async ({ request }) => {
    const res = await request.post('https://reqres.in/api/register',
        {
            data: {
                "email": "eve.holt@reqres.in",
                "password": "pistol"
            }
        })
    console.log(await res.json())
    console.log('status', await res.status())
    expect(res.status()).toBe(200)
});