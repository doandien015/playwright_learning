import { test, expect } from '@playwright/test';

test('Verify that home page is visible successfully', async ({ page }) => {
  await page.goto('https://automationexercise.com/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Automation Exercise/);
  await expect(page).toHaveURL(/automationexercise.com/);
});


