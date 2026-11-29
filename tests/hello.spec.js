import { test, expect } from "@playwright/test";
test("TodoMVC homepage", async ({ page }) => {
    await page.goto("https://demo.playwright.dev/todomvc/");
    await expect(page).toHaveTitle(/TodoMVC/);
    await expect(page.getByPlaceholder("What needs to be done?")).toBeVisible
});