import { $, $$ } from '@wdio/globals'
import Page from './page.js';

class HomePage extends Page {
    public get inputSearch () {
        return $('[data-test="search-query"]');
    }

    public get btnSearch () {
        return $('[data-test="search-submit"]');
    }

    public get productNames () {
        return $$('[data-test="product-name"]');
    }

    public get searchCaption () {
        return $('[data-test="search-caption"]');
    }

    public async search (term: string) {
        await this.inputSearch.setValue(term);
        await this.btnSearch.click();
        await this.searchCaption.waitForDisplayed({
            timeout: 15000,
            timeoutMsg: `Search for "${term}" did not complete`,
        });
    }

    public async getProductNames (): Promise<string[]> {
        return this.productNames.map((el) => el.getText());
    }

    public open () {
        return super.open('/');
    }
}

export default new HomePage();
