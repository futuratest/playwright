const { test, expect } = require('@playwright/test') ;
test('Handle checkboxes',async ({page})=>
{
await page.goto("url")
await page.locator("").check()
expect(await page.locator("")).toBeChecked()
expect(await page.locator("").isChecked()).toBeTruthy()

//Multiple checkboxes
const checkbox = [
   "//input[@id ='monday' and @type='checkbox']",
   "//input[@id ='sunday' and @type='checkbox']"
   ]
for(const locator of checkbox){  //select multiple checkboxes
    await page.locator(locator).check()
}

}
)