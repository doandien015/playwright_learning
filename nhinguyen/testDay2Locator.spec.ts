import { test, expect } from '@playwright/test';

test.only('Level 1: Login page', async ({ page }) => {
  const usernameValue = 'standard_user';
  const passwordValue = 'secret_sauce';

  await page.goto('https://www.saucedemo.com/');
  await expect(page).toHaveTitle(/Swag Labs/);
  
  // 1.4 Error message (after clicking Login with empty fields)
  await page.getByRole('textbox', { name: 'Password' }).fill(passwordValue);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.locator('[data-test="error"][role="alert"]')).toContainText('Username is required');

  // 1.5 X button that closes the error
  await page.locator('[data-test="error-button"]').click(); 
  await expect(page.getByText('Epic sadface: Username is required')).toBeHidden() ;

  //1.6 Page title after a valid login
  await page.getByRole('textbox', { name: 'Username' }).fill(usernameValue);
  await page.getByRole('textbox', { name: 'Password' }).fill(passwordValue);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory/);
  await expect(page.getByText('Products')).toBeVisible();


});