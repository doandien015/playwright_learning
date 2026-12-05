import { test, expect } from '@playwright/test';

// The site loads many Google ads. They can stall the page's load event past the test
// timeout and open full-page ads over buttons, so block them before each test.
test.beforeEach(async ({ page }) => {
  await page.route(/googlesyndication|doubleclick|adtrafficquality|fundingchoicesmessages|googleadservices/, route => route.abort());
});

// Test Case 1: Register User (automationexercise.com/test_cases)
test('Register User', async ({ page }) => {

  // 1-3. Launch browser, open the home page, verify it is visible
  await page.goto('/');
  await expect(page).toHaveTitle('Automation Exercise');
  await expect(page.getByRole('img', { name: 'Website for automation practice' })).toBeVisible();

  // 4-5. Click 'Signup / Login', verify 'New User Signup!'
  await page.getByRole('link', { name: 'Signup / Login' }).click();
  await expect(page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible();

  // 6-7. Enter name and email, click 'Signup'
  await page.getByTestId('signup-name').fill('Example User');
  await page.getByTestId('signup-email').fill('example2@user.com');
  await page.getByTestId('signup-button').click();

  // 8. Verify 'ENTER ACCOUNT INFORMATION' (uppercase is only CSS; the DOM text is title case)
  await expect(page.getByRole('heading', { name: 'Enter Account Information' })).toBeVisible();

  // 9. Title, Name, Email, Password, Date of birth
  await page.getByLabel('Mr.').check();
  await expect(page.getByTestId('name')).toHaveValue('Example User'); // prefilled from signup
  await expect(page.getByTestId('email')).toHaveValue('example2@user.com'); // prefilled and disabled
  await page.getByTestId('password').fill('ExamplePassword123');
  await page.getByTestId('days').selectOption('1');
  await page.getByTestId('months').selectOption({ label: 'January' });
  await page.getByTestId('years').selectOption('1998');

  // 10-11. Newsletter and partner offers checkboxes
  await page.getByLabel('Sign up for our newsletter!').check();
  await page.getByLabel('Receive special offers from our partners!').check();

  // 12. Address details
  await page.getByTestId('first_name').fill('Example');
  await page.getByTestId('last_name').fill('User');
  await page.getByTestId('company').fill('Example Company');
  await page.getByTestId('address').fill('123 Example Street');
  await page.getByTestId('address2').fill('Example Apartment');
  await page.getByTestId('country').selectOption('United States');
  await page.getByTestId('state').fill('Example State');
  await page.getByTestId('city').fill('Example City');
  await page.getByTestId('zipcode').fill('12345');
  await page.getByTestId('mobile_number').fill('123-456-7890');

  // 13-14. Create Account, verify 'ACCOUNT CREATED!'
  await page.getByTestId('create-account').click();
  await expect(page.getByTestId('account-created')).toHaveText('Account Created!');

  // 15-16. Continue, verify 'Logged in as <name>'
  await page.getByTestId('continue-button').click();
  await expect(page.getByText(`Logged in as Example User`)).toBeVisible();

  // 17-18. Delete Account, verify 'ACCOUNT DELETED!', click Continue
  await page.getByRole('link', { name: 'Delete Account' }).click();
  await expect(page.getByTestId('account-deleted')).toHaveText('Account Deleted!');
  await page.getByTestId('continue-button').click();
  await expect(page).toHaveURL('/');
});
