import { test, expect } from '@playwright/test';

  // 1. Launch browser and navigate to url
test('has title', async ({ page }) => {
  await page.goto('https://www.automationexercise.com/');
  // 3. Verify that home page is visible successfully. Expect a title "to contain" a substring.
  await expect(page).toHaveTitle('Automation Exercise');

  // 4. Click on 'Signup / Login' button
  await page.getByRole('link', { name: ' Signup / Login' }).click();

  // 5. Verify 'New User Signup!' is visible. Expects page to have a heading with the name of Installation.
await expect(page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible();

});

test('Register user', async ({ page }) => {
  await page.goto('https://www.automationexercise.com/');
  await expect(page).toHaveTitle('Automation Exercise'); // Expect a title "to contain" a substring.

  await page.getByRole('link', { name: 'Signup / Login' }).click();
  await expect(page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible(); // Expects page to have a heading with the name of Installation.

  // 6. Enter name and email address
  await page.locator('[data-qa="signup-name"]').fill('Test User');
  await page.locator('[data-qa="signup-email"]').fill(`testuser_${Date.now()}@test.com`);
  /*
 Why Date.now() in the email
Each run creates a new account. If you reuse the same email, step 8 will fail the second time with "Email Address already exist!". Date.now() adds a timestamp, so every run gets a new email such as testuser_1733241300000@example.com.
 */

  // 7. Click 'Signup' button
  const signUpBtn =  page.locator('[data-qa="signup-button"]')

await signUpBtn.click()

  // 8. Verify that 'ENTER ACCOUNT INFORMATION' is visible

await expect(page.getByRole('heading', { name: 'Enter Account Information' })).toBeVisible();
 
  // 9. Fill details: Title, Name, Email, Password, Date of birth
  // 9.1 Select title 'Mrs.'
await page.getByRole('radio', { name: 'Mrs.' }).check();
await expect(page.getByRole('radio', { name: 'Mrs.' })).toBeChecked();


});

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