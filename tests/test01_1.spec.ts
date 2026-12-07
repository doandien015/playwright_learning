test('Register user', async ({ page }) => {
  const userName = 'Nhi';
  const userEmail = `nhi_${Date.now()}@test.com`;

  // ... goto, Signup / Login, verify 'New User Signup!'

  // 6. Enter name and email address
  await page.locator('[data-qa="signup-name"]').fill(userName);
  await page.locator('[data-qa="signup-email"]').fill(userEmail);

  // 7. Click 'Signup' button
  await page.locator('[data-qa="signup-button"]').click();

  // 8. Verify 'Enter Account Information' is visible
  await expect(page.getByRole('heading', { name: 'Enter Account Information' })).toBeVisible();

  // 9.1 Select title 'Mrs.'
  await page.getByRole('radio', { name: 'Mrs.' }).check();
  await expect(page.getByRole('radio', { name: 'Mrs.' })).toBeChecked();

  // 9.2 Verify Name field is populated with the signup name
  await expect(page.locator('[data-qa="name"]')).toHaveValue(userName);

  // 9.3 Verify Email field is populated with the signup email
  await expect(page.locator('[data-qa="email"]')).toHaveValue(userEmail);
});