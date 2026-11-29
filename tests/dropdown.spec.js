const { test, expect } = require('@playwright/test') ;
test('soft assertion',async ({page})=>
{
    await page.goto('url')
    await page.locator("#country").selectOption('abc')
     await page.locator("#country").selectOption({label:'abc'})
      await page.locator("#country").selectOption({value:'abc'})
      await page.locator("#country").selectOption({index:2})
      await page.selectOption("#country",'abc')
       
      
}
)