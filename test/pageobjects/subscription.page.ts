import BasePage from './base.page';

class SubscriptionPage extends BasePage {

    get lnkMyCourses() {
        return $('#MyCourses');
    }

    get btnUpgrade() {
        return $('button[id^="upgrade_"]');
    }

    get btnSubscribe() {
        return $('button[id^="subscribePaidButton_"]');
    }

    get btnFinalSubscribe() {
        return $('#kt_modal_upgrade_plan_btn');
    }

    get btnPopupOk() {
        return $('button.swal2-confirm');
    }

    async clickMyCourses() {
        await this.scrollAndClick(this.lnkMyCourses);
    }

    async clickUpgrade() {
        await this.scrollAndClick(this.btnUpgrade);
    }

    async clickSubscribe() {
        await this.scrollAndClick(this.btnSubscribe);
    }

    async clickFinalSubscribe() {
        await this.scrollAndClick(this.btnFinalSubscribe);
    }

    // Optional popup after upgrade
    async clickPopupOkIfPresent() {

    try {

        const popup = $('button.swal2-confirm');

        await popup.waitForDisplayed({
            timeout: 10000
        });

        await popup.scrollIntoView();

        await browser.pause(1000);

        await popup.click();

        console.log('✅ OK Popup Clicked');

    } catch {

        console.log('ℹ️ OK Popup Not Found');
    }
}

    // Mandatory popup after payment
    async clickPaymentSuccessPopup() {

        await this.btnPopupOk.waitForDisplayed({
            timeout: 600000
        });

        await this.btnPopupOk.scrollIntoView({
            block: 'center',
            inline: 'center'
        });

        await browser.pause(2000);

        await this.btnPopupOk.click();

        console.log('✅ Payment Success Popup Clicked');
    }
}

export default new SubscriptionPage();