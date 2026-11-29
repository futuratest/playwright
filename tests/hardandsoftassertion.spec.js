const { test, expect } = require('@playwright/test') ;
test('soft assertion',async ({page})=>
{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
//Hard assertion
await expect (page).toHaveTitle('title')
await expect (page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
await expect (page.locator('.navbar-brand')).toBeVisible()

//soft assertion
await expect.soft(page).toHaveTitle('title')
await expect.soft(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
await expect.soft(page.locator('.navbar-brand')).toBeVisible()



}
)