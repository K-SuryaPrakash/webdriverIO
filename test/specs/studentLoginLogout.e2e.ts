import LoginPage from '../pageobjects/login.page';
import LogoutPage from '../pageobjects/logout.page';
// jsonHelper.ts may not export as an ES module; use require to import at runtime
// @ts-ignore
const JsonHelper = require('../utils/jsonHelper');

describe('Student Login Logout Flow', () => {
    it('Login → Skip → Sign Out', async () => {
        const data = JsonHelper.getData();
        const email = data.email;
        const password = data.password;

        console.log('Email:', email);
        console.log('Password:', password);

        await LoginPage.open();
        await LoginPage.login(email, password);
        console.log('✅ Login Successful');
        await browser.pause(3000);

        await LogoutPage.clickSkip();
        console.log('✅ Skip Clicked');
        await browser.pause(3000);

        await LogoutPage.clickSignOut();
        console.log('✅ Logged Out');
        await browser.pause(5000);

        // Repeat the same login/logout process with the same credentials
        await LoginPage.open();
        await LoginPage.login(email, password);
        console.log('✅ Second login successful');
        await browser.pause(3000);

        await LogoutPage.clickSkip();
        console.log('✅ Second skip clicked');
        await browser.pause(3000);

        await LogoutPage.clickSignOut();
        console.log('✅ Second logout completed');
        await browser.pause(3000);

        // Do not explicitly close the browser here; let WDIO manage session teardown.
    });
});
