import LoginPage from '../pageobjects/login.page';
import SubscriptionPage from '../pageobjects/subscription.page';

describe('Frontend Course Upgrade Flow', () => {

    it('Upgrade Course', async () => {

        try {

            await LoginPage.open();

            await browser.setWindowRect(0, 0, 1920, 1080);
            await browser.maximizeWindow();
            await browser.pause(500);
            await browser.execute(() => window.focus());

            await LoginPage.login(
                'praveenstudent2@yopmail.com',
                'Praveen@1234'
            );

            console.log('✅ Login Successful');

            await browser.pause(5000);

            await SubscriptionPage.clickMyCourses();

            console.log('✅ My Courses Clicked');

            await browser.pause(5000);

            await SubscriptionPage.clickUpgrade();

            console.log('✅ Upgrade Clicked');

            // Add To Cart Popup (optional)

            await SubscriptionPage.clickPopupOkIfPresent();

            await browser.pause(3000);

            await SubscriptionPage.clickSubscribe();

            console.log('✅ Subscribe Clicked');

            await browser.pause(3000);

            await SubscriptionPage.clickFinalSubscribe();

            console.log('✅ Final Subscribe Clicked');

            console.log('🟡 Complete Razorpay Payment Manually');

            // WAIT FOR PAYMENT SUCCESS POPUP

            await SubscriptionPage.btnPopupOk.waitForDisplayed({
                timeout: 600000 // 10 minutes
            });

            await SubscriptionPage.btnPopupOk.scrollIntoView({
                block: 'center',
                inline: 'center'
            });

            await browser.pause(2000);

            await SubscriptionPage.btnPopupOk.click();

            console.log('✅ Payment Success Popup Clicked');

            // WAIT FOR REDIRECT TO MY COURSES

            await browser.waitUntil(
                async () => {
                    const currentUrl = await browser.getUrl();

                    return currentUrl.includes(
                        '/profile/(profile:MyCourses)'
                    );
                },
                {
                    timeout: 120000,
                    interval: 3000,
                    timeoutMsg:
                        'My Courses page not loaded'
                }
            );

            console.log(
                '✅ Redirected To My Courses Page'
            );

            // KEEP BROWSER OPEN

            await browser.pause(300000);

        } catch (error) {

            console.error(
                '❌ Test Failed',
                error
            );

            await browser.pause(300000);

            throw error;
        }
    });
});