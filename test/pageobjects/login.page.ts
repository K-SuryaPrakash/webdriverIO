import BasePage from './base.page';

class LoginPage extends BasePage {

    get txtEmail() {
        return $('#email');
    }

    get txtPassword() {
        return $('#password');
    }

    get btnLogin() {
        return $('#kt_sign_in_submit');
    }

    async open() {

        await browser.url(
            'https://dev-beta.becomeaskiller.com/skillerarena/signin'
        );

        await browser.setWindowSize(
            1920,
            1080
        );

        await browser.maximizeWindow();
    }

    async login(
        email: string,
        password: string
    ) {

        await this.txtEmail.waitForDisplayed({
            timeout: 30000
        });

        await this.txtEmail.setValue(
            email
        );

        await this.txtPassword.setValue(
            password
        );

        await this.btnLogin.scrollIntoView({
            inline: 'center',
            block: 'center'
        });

        await browser.pause(1000);

        await this.btnLogin.click();
    }
}

export default new LoginPage();