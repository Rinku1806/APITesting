import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: false,    // runs test with in a spec file sequentially if set to false , but if multiple spec files are there , the files will run in parallel
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 1,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,    // how many cores you have and playwright will take half  of cores as workers , want to use one worker set undefined to 1
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [['html',{open:'never'}], ['list']],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {

    // one method of automatic authorization
    //extraHTTPHeaders :{
    //Authorization : 'Every single request will have to go through this authorization, but if any of the test if does not need this you can not skip this, but this benefit for API signature'
    //}

    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'retain-on-failure',
    /* For defining 
    extraHTTPHeaders :{
    
    },

    httpCredentials :{
      username :'',
      password : ''
    },

*/

  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'ui-testing',
      testDir: './tests/ui-tests',
      use: {
        ...devices['Desktop Chrome'],
        defaultBrowserType: 'chromium',
        trace: 'retain-on-failure'
      },
    },

    {
      name: 'api-testing',
      testDir: './tests/SmokeTests',
      testMatch: ['smoke*', 'neg*', 'har*'],
      dependencies: ['request-tests'],
      use: {

        trace: 'retain-on-failure'
        /*extraHTTPHeaders : {

        }*/
      },


    },
    {
      name: 'request-tests',
      testMatch: 'Get*'

    }

    /* {
       name: 'firefox',
       use: { ...devices['Desktop Firefox'] },
     },
 
     {
       name: 'webkit',
       use: { ...devices['Desktop Safari'] },
     },*/

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],


  //****** */ this is used when we have UI for the application for api testing this can be removed
  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
