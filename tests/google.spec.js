const { test, expect } = require('@playwright/test') ;
test('verify application title',async function({page})
    {
await page.goto("https://www.google.com/")
await page.locator('name=q').fill("abc")
// const pagetitle = page.title()
// console.log("page title is  " + pagetitle)
// //await expect(page).toHaveTitle("")
// const url = await page.url()
// console.log("title is  " + url)
// const title = await page.title
// console.log("title is  " + title)
// await expect(page).toHaveTitle("Google")
// //await expect(page).toHaveTitle("Yahoo")
// await expect(page).toHaveURL("https://www.google.com/")
// page.close();
    }
);

