import { When, Then } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import type { AxiosResponse } from 'axios';

import { api } from '../support/api-client.js';

let response: AxiosResponse;

When('I send a login request with email {string} and password {string}', async (email: string, password: string) => {
    response = await api.post('/users/login', { email, password });
});

When('I search the products API for {string}', async (term: string) => {
    response = await api.get('/products/search', { params: { q: term } });
});

Then('the API response status should be {int}', (status: number) => {
    expect(response.status).toBe(status);
});

Then('the response should contain an access token', () => {
    expect(response.data.access_token).toBeDefined();
    expect(typeof response.data.access_token).toBe('string');
});

Then('the response should contain at least one product', () => {
    expect(response.data.data.length).toBeGreaterThan(0);
});

Then('the response should contain no products', () => {
    expect(response.data.data.length).toBe(0);
});

Then('at least one returned product name should contain {string}', (term: string) => {
    const names: string[] = response.data.data.map((product: { name: string }) => product.name);
    expect(names.some(name => name.toLowerCase().includes(term.toLowerCase()))).toBe(true);
});
