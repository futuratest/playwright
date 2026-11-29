const { test, expect } = require('@playwright/test');

// test('first function', () => {
//     console.log('helloworld');
//     expect(1).toBe(1);
// });
// test.only('first function 222', () => {
//     console.log('helloworl222d');
//     expect(1).toBe(1);
// })
test('first function 222', async ({page}) => {
    await page.goto('https://www.demoblaze.com/') 
    const pagetitle = await page.title()
    console.log("page title is  " + pagetitle)
    console.log('helloworl222d');
    
});