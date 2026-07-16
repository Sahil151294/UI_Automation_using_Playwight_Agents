import { test, expect } from '@playwright/test';

test('logs in with admin credentials and checks for login errors', async ({ page }) => {
  const url = 'https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC';

  await page.goto(url, { waitUntil: 'domcontentloaded' });

  await expect(page.locator('input[name="username"]')).toBeVisible();
  await expect(page.locator('input[name="password"]')).toBeVisible();
  await expect(page.locator('input[type="submit"]')).toBeVisible();

  await page.fill('input[name="username"]', 'admin');
  await page.fill('input[name="password"]', 'admin123');
  await page.click('input[type="submit"]');

  await page.waitForTimeout(2000);

  const errorLocator = page.locator('text=/error|invalid|incorrect|could not be verified/i').first();
  const errorVisible = await errorLocator.isVisible().catch(() => false);

  if (errorVisible) {
    const errorText = (await errorLocator.textContent())?.trim();
    console.log(`Login error message detected: ${errorText}`);
  } else {
    console.log('No login error message was displayed.');
  }
});
