import { Given, When, Then } from '@wdio/cucumber-framework';
import { browser, expect } from '@wdio/globals';

import HomePage from '../pageobjects/home.page.js';

Given('I am on the home page', async () => {
    await HomePage.open();
});

When('I search for {string}', async (term: string) => {
    await HomePage.search(term);
});

Then('I should see at least one product in the results', async () => {
    await browser.waitUntil(
        async () => (await HomePage.productNames.length) > 0,
        {
            timeout: 10000,
            timeoutMsg: 'Expected at least one product in the search results',
        }
    );
    const total = await HomePage.productNames.length;
    expect(total).toBeGreaterThan(0);
});

Then('at least one result should contain {string}', async (term: string) => {
    const names = await HomePage.getProductNames();
    expect(names.some(name => name.toLowerCase().includes(term.toLowerCase()))).toBe(true);
});

Then('I should see no products in the results', async () => {
    await browser.waitUntil(
        async () => (await HomePage.productNames.length) === 0,
        {
            timeout: 10000,
            timeoutMsg: 'Expected no products in the search results',
        }
    );
    const total = await HomePage.productNames.length;
    expect(total).toBe(0);
});
