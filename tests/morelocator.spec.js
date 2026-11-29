const { test, expect } = require('@playwright/test') ;
test('built in locators',async ({page})=>
    {
        //  await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
        //  const logo = await page.getByAltText('company-branding')
        //  await expect (logo).toBeVisible()
        const a = 'jijisree';
        const b = 'jijisree';
        expect(a === b).toBeTruthys()
    }
)