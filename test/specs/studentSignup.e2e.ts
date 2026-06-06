import LoginPage from '../pageobjects/login.page';
import { JsonHelper } from '../utils/jsonHelper';

describe('Student Login', () => {

    it('Login Using JSON Credentials', async () => {

        const data =
            JsonHelper.getData();

        const email =
            data.email;

        const password =
            data.password;

        console.log(
            'Email:',
            email
        );

        console.log(
            'Password:',
            password
        );

        await LoginPage.open();

        await LoginPage.login(
            email,
            password
        );

        console.log(
            '✅ Login Successful'
        );

        await browser.pause(5000);
    });
});