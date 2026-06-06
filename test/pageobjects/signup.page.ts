import BasePage from './base.page';

class SignupPage extends BasePage {

    get signupLink() {
        return $('#signupLink');
    }

    get txtEmail() {
        return $('#email');
    }

    get txtPassword() {
        return $('#password');
    }

    get txtConfirmPassword() {
        return $('#Repeatpassword');
    }

    get chkTerms() {
        return $('#toc');
    }

    get btnSignup() {
        return $('#kt_sign_up_submit');
    }

    get studentCard() {
        return $('a.fw-bold.text-dark.fs-4.mb-2.text-hover-primary');
    }

    get btnAccountTypeContinue() {
        return $('#kt_account_type_continue');
    }

    get ugStudentOption() {
        return $('//*[contains(text(),"College/University UG Student")]');
    }

    get btnProfileTypeContinue() {
        return $('#kt_profile_type_continue');
    }

    get txtFirstName() {
        return $('#first_name');
    }

    get txtLastName() {
        return $('#last_name');
    }

    get txtDob() {
        return $('#dob');
    }

    get ddlCountry() {
        return $('#Country');
    }

    get txtMobile() {
        return $('#mobile_number');
    }

    get btnProfileSubmit() {
        return $('#kt_profile_detail_submit');
    }

    get btnPopupOk() {
        return $('button.swal2-confirm');
    }

    async open() {

        await browser.url(
            'https://dev-beta.becomeaskiller.com/skillerarena/signin'
        );

        await browser.maximizeWindow();
    }

    async clickSignupLink() {

        await this.signupLink.waitForDisplayed({
            timeout: 30000
        });

        await this.signupLink.scrollIntoView({
            inline: 'center',
            block: 'center'
        });

        await browser.pause(1000);

        await this.signupLink.click();
    }

    async signup(
        email: string,
        password: string
    ) {

        await this.txtEmail.waitForDisplayed({
            timeout: 30000
        });

        await this.txtEmail.setValue(email);

        await this.txtPassword.setValue(password);

        await this.txtConfirmPassword.setValue(password);

        await this.chkTerms.click();

        await browser.pause(1000);

        await this.btnSignup.click();
    }

    generateMobileNumber(): string {

        return (
            '9' +
            Math.floor(
                100000000 +
                Math.random() * 900000000
            ).toString()
        );
    }

    generateDob(): string {

        const year =
            Math.floor(
                Math.random() * (2007 - 1995 + 1)
            ) + 1995;

        const month =
            String(
                Math.floor(Math.random() * 12) + 1
            ).padStart(2, '0');

        const day =
            String(
                Math.floor(Math.random() * 28) + 1
            ).padStart(2, '0');

        return `${day}-${month}-${year}`;
    }

    async clickPopupOk() {

        await this.btnPopupOk.waitForDisplayed({
            timeout: 30000
        });

        await this.btnPopupOk.scrollIntoView({
            inline: 'center',
            block: 'center'
        });

        await browser.pause(1000);

        await this.btnPopupOk.click();
    }

    async completeProfile() {

        await this.studentCard.waitForDisplayed({
            timeout: 30000
        });

        await this.studentCard.scrollIntoView({
            inline: 'center',
            block: 'center'
        });

        await browser.pause(1000);

        await this.studentCard.click();

        await this.btnAccountTypeContinue.scrollIntoView({
            inline: 'center',
            block: 'center'
        });

        await browser.pause(1000);

        await this.btnAccountTypeContinue.click();

        await this.ugStudentOption.waitForDisplayed({
            timeout: 30000
        });

        await this.ugStudentOption.scrollIntoView({
            inline: 'center',
            block: 'center'
        });

        await browser.pause(1000);

        await this.ugStudentOption.click();

        await this.btnProfileTypeContinue.scrollIntoView({
            inline: 'center',
            block: 'center'
        });

        await browser.pause(1000);

        await this.btnProfileTypeContinue.click();

        await this.txtFirstName.waitForDisplayed({
            timeout: 30000
        });

        await this.txtFirstName.setValue('Surya');

        await this.txtLastName.setValue('Prakash');

        const dob = this.generateDob();

        console.log('Generated DOB:', dob);

        await this.txtDob.setValue(dob);

        await this.ddlCountry.selectByVisibleText('India');

        const mobile =
            this.generateMobileNumber();

        console.log(
            'Generated Mobile:',
            mobile
        );

        await this.txtMobile.setValue(mobile);

        await this.btnProfileSubmit.scrollIntoView({
            inline: 'center',
            block: 'center'
        });

        await browser.pause(1000);

        await this.btnProfileSubmit.click();

        console.log(
            '✅ Profile Submitted'
        );

        await this.clickPopupOk();

        console.log(
            '✅ Success Popup Clicked'
        );

        // Wait for redirect

        await browser.pause(5000);

        console.log(
            '✅ Redirect Completed'
        );

        // Keep browser open

        await browser.pause(5000);

        await browser.deleteSession();
    }
}

export default new SignupPage();