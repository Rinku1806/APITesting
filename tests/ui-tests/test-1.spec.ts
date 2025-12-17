import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  
await page.goto('https://ridewinners.com/signin');
await page.getByRole('textbox', { name: 'Email address' }).click();
await page.getByRole('textbox', { name: 'Email address' }).fill('kumarbhunesh@gmail.com');
await page.getByRole('textbox', { name: 'Password' }).click();
await page.getByRole('textbox', { name: 'Password' }).fill('Arab@Pati100');
await page.getByRole('button', { name: 'Sign in' }).click();

});