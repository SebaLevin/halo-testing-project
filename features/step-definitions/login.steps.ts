import { Given, When, Then } from '@wdio/cucumber-framework';
import { browser, expect } from '@wdio/globals';

import LoginPage from '../pageobjects/login.page.js';

Given('I am on the login page', async () => {
    await LoginPage.open();
});

When('I log in with email {string} and password {string}', async (email: string, password: string) => {
    await LoginPage.login(email, password);
});

Then('I should be redirected to my account area', async () => {
    await browser.waitUntil(
        async () => (await browser.getUrl()).includes('/account'),
        {
            timeout: 10000,
            timeoutMsg: 'Expected to be redirected to the account area after login',
        }
    );
});

Then('I should see a login error message', async () => {
    await expect(LoginPage.loginError).toBeDisplayed();
    await expect(LoginPage.loginError).toHaveText(
        expect.stringContaining('Invalid email or password')
    );
});
