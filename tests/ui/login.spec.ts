import { test } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';

test.describe('Login page', () => {
  test('accepts valid credentials', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('tomsmith', 'SuperSecretPassword!');
    await login.expectMessage('You logged into a secure area!');
  });

  test('shows an error for an invalid password', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('tomsmith', 'incorrect-password');
    await login.expectMessage('Your password is invalid!');
  });
});