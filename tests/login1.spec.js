const { test, expect } = require('@playwright/test')
test.use({viewport:{width:1500,height:1000}})
test("valid login", async function ({ page }) {
    await page.goto("https://www.saucedemo.com/")
    console.log(await page.viewportSize().width)
    console.log(await page.viewportSize().height)
    await page.locator("//input[@id='user-name']").fill('standard_user')
    await page.locator("#password").fill("secret_sauce")
    await page.locator("//input[@id='login-button']").click()
    //await page.
    await page.waitForTimeout(5000)
    // await expect(page).toHaveURL(/dashboard/)
    await page.locator("//button[@id='add-to-cart-sauce-labs-backpack']").click()
    await page.waitForTimeout(3000)
    await expect(page).toHaveURL(/inventory/)


}
)