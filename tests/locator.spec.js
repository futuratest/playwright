import{test,expect} from '@playwright/test'
test("locators" ,async ({page})=>{
 await page.goto('https://www.demoblaze.com/')   
 await page.locator('id=login2').click()
 //or
//  await page.click('id=login2')
//  await page.fill('#loginusername','abc')
//  //await page.type('#loginusername','abc')
// await page.fill("input[id='loginpassword']",'abc@123')
// const logoutlink = await page.locator(xpath)
// await expect(logoutlink).toBeVisible()

// const links = await page.$$('a')
// for(const link of links){
//     const linktext = await link.textContent()   //gettext method in selenium
//     console.log(linktext)
// }



// await page.close()
}

)

