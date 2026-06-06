import BasePage from './base.page';

class LogoutPage extends BasePage {

    get btnSkip() {
        return $('//button[normalize-space()="Skip"] | //button[contains(normalize-space(.), "Skip")] | //*[@role="button" and normalize-space()="Skip"] | //a[normalize-space()="Skip"]');
    }

    get profileMenu() {

        // Change this selector if your profile icon differs

        return $('div[data-kt-menu-trigger]');
    }

    get btnSignOut() {
        return $('//a[contains(text(),"Sign Out")]');
    }

    async clickSkip() {

        await this.btnSkip.waitForDisplayed({
            timeout: 30000
        });

        await this.btnSkip.scrollIntoView({
            inline: 'center',
            block: 'center'
        });

        await browser.pause(1000);

        await this.btnSkip.click();

        console.log(
            '✅ Skip Button Clicked'
        );
    }

    async clickSignOut() {

        await this.profileMenu.waitForDisplayed({
            timeout: 30000
        });

        await this.profileMenu.scrollIntoView({
            inline: 'center',
            block: 'center'
        });

        await browser.pause(1000);

        await this.profileMenu.click();

        await this.btnSignOut.waitForDisplayed({
            timeout: 30000
        });

        await this.btnSignOut.scrollIntoView({
            inline: 'center',
            block: 'center'
        });

        await browser.pause(1000);

        await this.btnSignOut.click();

        console.log(
            '✅ Sign Out Clicked'
        );
    }
}

export default new LogoutPage();