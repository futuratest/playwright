import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://thefuturalabs.com/');
  await page.locator('#menu-item-35').getByRole('link', { name: 'About' }).click();
  await page.getByRole('link', { name: 'Coding', exact: true }).click();
  await page.locator('#menu-item-1865').getByRole('link', { name: 'Power BI' }).click();
  await page.locator('#getintouch').getByRole('textbox', { name: 'Your name' }).click();
  await page.locator('#getintouch').getByRole('textbox', { name: 'Your name' }).fill('dwdfsfsdf');
  await page.locator('section').filter({ hasText: 'Power BI Course in Kerala' }).click();
});