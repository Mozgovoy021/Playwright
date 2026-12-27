const { test, expect } = require('@playwright/test');

test.describe('Home page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should open home page', async ({ page }) => {
    await expect(page).toHaveTitle('Hillel Qauto');
    await expect(page.locator('h1')).toHaveText('Do more!');
  });

  test('should show sign in and sign up buttons', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Sign up' })).toBeVisible();
  });
});
