export default class BasePage {

    async scrollAndClick(element: any, retries = 3) {
        for (let attempt = 1; attempt <= retries; attempt++) {
            try {
                await element.waitForDisplayed({ timeout: 30000 });

                await element.scrollIntoView({
                    block: 'center',
                    inline: 'center'
                });

                await browser.pause(1000);

                await element.waitForClickable({ timeout: 30000 });

                await element.click();
                return;
            } catch (err) {
                if (attempt === retries) throw err;
                await browser.pause(1000);
            }
        }
    }
}