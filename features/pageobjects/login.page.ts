import { $ } from '@wdio/globals'
import Page from './page.js';

class LoginPage extends Page {
    public get inputEmail () {
        return $('[data-test="email"]');
    }

    public get inputPassword () {
        return $('[data-test="password"]');
    }

    public get btnSubmit () {
        return $('[data-test="login-submit"]');
    }

    public get loginError () {
        return $('[data-test="login-error"]');
    }

    public async login (email: string, password: string) {
        await this.inputEmail.setValue(email);
        await this.inputPassword.setValue(password);
        await this.btnSubmit.click();
    }

    public open () {
        return super.open('/auth/login');
    }
}

export default new LoginPage();
