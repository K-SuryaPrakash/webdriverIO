import LoginPage from '../pageobjects/login.page';
import LogoutPage from '../pageobjects/logout.page';
import { JsonHelper } from '../utils/jsonHelper';

describe(
    'Student Login Logout Flow',
    () => {

        it(
            'Login → Skip → Sign Out',
            async () => {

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

                // Login

                await LoginPage.open();

                await LoginPage.login(
                    email,
                    password
                );

                console.log(
                    '✅ Login Successful'
                );

                await browser.pause(3000);

                // Skip

                await LogoutPage.clickSkip();

                console.log(
                    '✅ Skip Clicked'
                );

                await browser.pause(3000);

                // Sign Out

                await LogoutPage.clickSignOut();

                console.log(
                    '✅ Logged Out'
                );

                await browser.pause(5000);
            }
        );
    }
);