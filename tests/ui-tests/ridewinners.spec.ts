import { test, expect } from '@playwright/test'

test(`Ridewinner sector wise companies count and total`, async ({ page }) => {

    page.goto("https://ridewinners.com/pulse/latest/market-pulse/All%20Cap")
    await page.getByRole('textbox', { name: 'Email address' }).click();
    await page.getByRole('textbox', { name: 'Email address' }).fill('kumarbhunesh@gmail.com');
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('Arab@Pati100');
    await page.getByRole('button', { name: 'Sign in' }).click();

  //  await page.
//#app > div > div > div > div:nth-child(4) > div > div > div > table > tbody





})