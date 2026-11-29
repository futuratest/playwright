import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.google.com/');
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('playwright');
  await page.goto('https://www.google.com/sorry/index?continue=https://www.google.com/search%3Fq%3Dplaywright%26sca_esv%3Dda0da0d6da6c68d3%26source%3Dhp%26ei%3Df8RxaoiLO4ORseMP_JjgyQE%26iflsig%3DABILxe8AAAAAanHSj1ltFs0OepjlkfEnL648SGwOxSW5%26ved%3D0ahUKEwjIxuak54aWAxWDSGwGHXwMOBkQ4dUDCCE%26uact%3D5%26oq%3Dplaywright%26gs_lp%3DEgdnd3Mtd2l6IgpwbGF5d3JpZ2h0MggQABiABBixAzIIEAAYgAQYsQMyCBAAGIAEGLEDMggQABiABBixAzILEAAYgAQYsQMYgwEyCBAAGIAEGLEDMggQABiABBixAzIIEAAYgAQYsQMyCxAAGIAEGLEDGIMBMgsQABiABBixAxiDAUi1OVDCF1j8MHABeACQAQCYAfwCoAH6HKoBBDMtMTC4AQPIAQD4AQGYAgugAqcdqAIKwgIKEC4YAxiPARjqAsICChAAGAMYjwEY6gLCAgUQABiABMICERAAGIAEGIoFGI0GGLEDGIMBwgIIEC4YsQMYgATCAgUQLhiABMICDhAuGIAEGIoFGI0GGLEDwgIIEC4YgAQYsQPCAgsQABiABBiKBRiSA8ICCBAAGIAEGMkDwgILEC4YgAQYsQMY5QSYAwfxBeoIgKT9HNLOkgcGMS4zLTEwoAfGPLIHBDMtMTC4B58dwgcFMC45LjLIBx2ACAE%26sclient%3Dgws-wiz%26sei%3DisRxaus80KiG9w_ayazZBw&q=EhAkBogAkBYOS4VZvAgyEBQbGIqJx9MGIjCZRAOQmXoHq5Y8N9zNipS5vlmxax9PtwqMwtt91XHm3rm2Sqrr-m76zkdJBGryoOEyAVJaAUM');
});


