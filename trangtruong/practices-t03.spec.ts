import { test, expect } from '@playwright/test';

test('TC01-1: Input actions - saucedemo.com', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.locator('#user-name').pressSequentially('standard_user', { delay: 100 })
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#password').press('Enter');
  await expect(page.locator('[data-test="title"]')).toContainText('Products');
  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

});

test('TC01-2: Input actions - herokuapp.com', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');
  const cBox01 =  page.getByRole('checkbox').nth(0);
  const cBox02 =  page.getByRole('checkbox').nth(1);
  await cBox01.check();
  await cBox02.uncheck();
  await expect(cBox01).toBeChecked();
  await expect(cBox02).not.toBeChecked();

  await page.goto('https://the-internet.herokuapp.com/hovers');
  await page.locator('.figure').first().hover();
  await expect(page.locator('.figcaption').first()).toBeVisible();

});

test('TC02-1: Dynamic_loading', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');
  await page.getByRole('button', { name : 'Start'}).click();

  await expect(page.locator('#finish')).toHaveText('Hello World!', { timeout:10000 });

});

test('TC02-2: Dynamic_controls', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
  await page.getByRole('button', {name : 'Enable'}).click();
  await page.locator('#input-example input').fill('Hello');

  await expect(page.locator('#message')).toHaveText("It's enabled!");

  await page.getByRole('button', {name : 'Remove'}).click();
  await expect(page.locator('#checkbox')).toBeHidden();

});


test.describe('TC03: Navigate - Using baseurl', () => {
    test.use({ baseURL: 'https://www.saucedemo.com'});

    test('Navigate', async ({ page }) => {
        await page.goto('/');
        await expect(page).toHaveTitle('Swag Labs');
        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#password').press('Enter');
        await expect(page).toHaveURL('/inventory.html');
        await page.getByText('Sauce Labs Backpack').click();
        await page.waitForURL('/inventory-item.html?id=4');
        await page.goBack();
        await page.reload();
        await page.locator('#add-to-cart-sauce-labs-backpack').click();
        await expect(page.locator('[data-test="shopping-cart-badge"]')).toContainText('1');
        await page.locator('#react-burger-menu-btn').click();
        await page.locator('#logout_sidebar_link').click();
        await page.goto('/inventory.html');
        await expect(page.locator('[data-test="error"]')).toContainText('You can only access');

    });

});

test('TC04: iFrame', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/iframe');
    const editor = page.frameLocator('#mce_0_ifr').locator('#tinymce');
    await expect(editor).toHaveText('Your content goes here.');

    await page.goto('https://the-internet.herokuapp.com/nested_frames');
    await expect(page.frameLocator('frame[name="frame-top"]').frameLocator('frame[name="frame-middle"]').locator('#content')).toContainText('MIDDLE');
    await expect(page.frameLocator('frame[name="frame-bottom"]').locator('body')).toHaveText('BOTTOM');

});

test('TC05: Dialogs, modals and new tab', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    page.once('dialog', async d => { expect(d.message()).toBe('I am a JS Alert'); await d.accept(); });
    await page.getByRole('button', { name: 'Click for JS Alert' }).click();
    await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');

    page.once('dialog', d => d.dismiss());
    await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
    await expect(page.locator('#result')).toHaveText('You clicked: Cancel');

    page.once('dialog', d => d.accept('Playwright'));
    await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
    await expect(page.locator('#result')).toHaveText('You entered: Playwright');
}); 

test('TC06: Uploads and downloads', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/upload');
    await page.locator('#file-upload').setInputFiles('tests/data/upload-sample.txt');
    await page.locator('#file-submit').click();
    await expect(page.locator('#uploaded-files')).toHaveText('upload-sample.txt');
    
    await page.goto('https://the-internet.herokuapp.com/download');
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('link', {name: 'upload-sample.txt'}).click(); 
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('upload-sample.txt');
    await download.saveAs('downloads/' + download.suggestedFilename());

});