import path from 'path';
import BasePage from './base.page';

class TrainerSignupPage extends BasePage {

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

    // Trainer Selection

    get trainerCard() {
        return $('//a[contains(normalize-space(.),"Trainer")]');
    }

    get btnAccountTypeContinue() {
        return $('#kt_account_type_continue');
    }

    // Early Career Professional

    get earlyCareerProfessional() {
        return $('//span[contains(text(),"Early Career Professional")]');
    }

    get btnProfileTypeContinue() {
        return $('#kt_profile_type_continue');
    }

    // Profile Details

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

    // Popup

    get btnPopupOk() {
        return $('button.swal2-confirm');
    }

    // Email Verification

    get btnVerifyEmail() {
        return $('#verify_email');
    }

    get emailOtp1() {
        return $('#code_1');
    }

    get emailOtp2() {
        return $('#code_2');
    }

    get emailOtp3() {
        return $('#code_3');
    }

    get emailOtp4() {
        return $('#code_4');
    }

    get btnEmailSubmit() {
        return $('#kt_security_submit');
    }

    // Mobile Verification

    get btnVerifyMobile() {
        return $('#verify_mobile');
    }

    get mobileOtp1() {
        return $('#code_5');
    }

    get mobileOtp2() {
        return $('#code_6');
    }

    get mobileOtp3() {
        return $('#code_7');
    }

    get mobileOtp4() {
        return $('#code_8');
    }

    get btnMobileSubmit() {
        return $('#mobile_otp_submit');
    }

    // Final Link

    get btnClickHere() {
        return $('#kt_click_here');
    }
    

    // Skill Set

get skillDropdown() {
    return $('div.ng-input');
}

get javaOption() {
    return $('//span[text()="Java"]');
}

get txtSkillExperience() {
    return $('#year');
}

get rating3Star() {
    return $('#kt_rating_input_3');
}

get rating3StarLabel() {
    return $('label[for="kt_rating_input_3"]');
}

get btnSkillSubmit() {
    return $('#submit_skillset');
}

get btnNext() {
    return $('#next');
}

// Experience

get txtCompanyName() {
    return $('#companyName');
}

get txtDesignation() {
    return $('#designation');
}

get ddlYearFrom() {
    return $('#YearFrom');
}

get ddlMonthFrom() {
    return $('#monthFrom');
}

get ddlYearTo() {
    return $('#YearTo');
}

get ddlMonthTo() {
    return $('#MonthTo');
}

get txtDescription() {
    return $('#description');
}

get txtCTC() {
    return $('#CTC');
}

get btnWorkSubmit() {
    return $('#submit_work');
}

get btnContinue() {
    return $('#continue');
}

// Education

get bachelorOption() {
    return $('//span[contains(text(),"Bachelor of Science")]');
}

get txtInstituteName() {
    return $('#schoolname');
}

get txtPlace() {
    return $('#place');
}

get txtPercentage() {
    return $('#percentage');
}

get ddlPassedOutYear() {
    return $('select#year');
}

get btnEducationContinue() {
    return $('#kt_continue');
}

// Documents Upload

get btnAttachResume() {
    return $('#attach_profile_file');
}

get resumeFileInput() {
    return $('#attach_profile_file input[type="file"], #attach_profile_file + input[type="file"], input[type="file"][id="profile_file"], input[type="file"][name="profile_file"], input[type="file"][name="resume"]');
}

get btnUploadResume() {
    return $('#upload_profile');
}

get btnAttachPan() {
    return $('#attach_pan_file');
}

get panFileInput() {
    return $('#attach_pan_file input[type="file"], #attach_pan_file + input[type="file"], input[type="file"][id="pan_file"], input[type="file"][name="pan_file"], input[type="file"][name="pan"]');
}

get btnUploadPan() {
    return $('#upload_pan');
}

get btnAttachAadhar() {
    return $('#attach_aadhar_file');
}

get aadharFileInput() {
    return $('#attach_aadhar_file input[type="file"], #attach_aadhar_file + input[type="file"], input[type="file"][id="aadhar_file"], input[type="file"][name="aadhar_file"], input[type="file"][name="aadhar"]');
}

get btnUploadAadhar() {
    return $('#upload_aadhar');
}

get btnFinalContinue() {
    return $('#kt_next');
}
    async open() {

        await browser.url(
            'https://dev-beta.becomeaskiller.com/skillerarena/signin'
        );

        await browser.maximizeWindow();
    }

    async clickSignupLink() {

        await this.scrollAndClick(
            this.signupLink
        );
    }

    async signup(
        email: string,
        password: string
    ) {

        await this.txtEmail.setValue(
            email
        );

        await this.txtPassword.setValue(
            password
        );

        await this.txtConfirmPassword.setValue(
            password
        );

        await this.chkTerms.click();

        await browser.pause(1000);

        await this.btnSignup.click();
    }

    generateMobileNumber() {

        return (
            '9' +
            Math.floor(
                100000000 +
                Math.random() * 900000000
            ).toString()
        );
    }
    
generateDob() {

    const year =
        Math.floor(
            Math.random() * (2005 - 1970 + 1)
        ) + 1970;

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

        await browser.pause(5000);

        await this.btnPopupOk.click();
    }

    async enterEmailOtp() {

        await this.emailOtp1.setValue('2');
        await this.emailOtp2.setValue('2');
        await this.emailOtp3.setValue('2');
        await this.emailOtp4.setValue('2');

        await this.btnEmailSubmit.scrollIntoView({
            inline: 'center',
            block: 'center'
        });

        await browser.pause(5000);

        await this.btnEmailSubmit.click();
    }

    async enterMobileOtp() {

        await this.mobileOtp1.setValue('2');
        await this.mobileOtp2.setValue('2');
        await this.mobileOtp3.setValue('2');
        await this.mobileOtp4.setValue('2');

        await this.btnMobileSubmit.scrollIntoView({
            inline: 'center',
            block: 'center'
        });

        await browser.pause(5000);

        await this.btnMobileSubmit.click();
    }

    async completeTrainerProfile() {

        await this.scrollAndClick(
            this.trainerCard
        );

        await this.scrollAndClick(
            this.btnAccountTypeContinue
        );

        await this.scrollAndClick(
            this.earlyCareerProfessional
        );

        await this.scrollAndClick(
            this.btnProfileTypeContinue
        );

        await this.txtFirstName.setValue(
            'Trainer'
        );

        await this.txtLastName.setValue(
            'Automation'
        );

        await this.txtDob.setValue(
            this.generateDob()
        );

        await this.ddlCountry.selectByVisibleText(
            'India'
        );

        await this.txtMobile.setValue(
            this.generateMobileNumber()
        );

        await this.scrollAndClick(
            this.btnProfileSubmit
        );

        await this.clickPopupOk();

        // Email Verification

        await this.scrollAndClick(
            this.btnVerifyEmail
        );

        await this.enterEmailOtp();

        await this.clickPopupOk();

        // Mobile Verification

        await this.scrollAndClick(
            this.btnVerifyMobile
        );

        await this.enterMobileOtp();

        await this.clickPopupOk();

        // Final Redirect

        await this.scrollAndClick(
            this.btnClickHere
        );

        // proceed through the trainer wizard steps
        await browser.pause(2000);

        await this.fillSkillSet();
        await this.fillExperience();
        await this.fillEducation();

        console.log(
            '✅ Trainer Signup Completed'
        );

        await browser.pause(3000);
    }

async fillSkillSet() {

    await this.skillDropdown.click();

    await browser.pause(2000);

    await this.javaOption.click();

    await this.txtSkillExperience.setValue('1');

    await this.scrollAndClick(this.rating3StarLabel);

    await this.scrollAndClick(this.btnSkillSubmit);

    await this.clickPopupOk();

    await this.btnNext.click();
}

async fillExperience() {

    await this.txtCompanyName.setValue(
        'Supreme Technologies'
    );

    await this.txtDesignation.setValue(
        'Developer'
    );

    await this.ddlYearFrom.selectByVisibleText(
        '2025'
    );

    await this.ddlMonthFrom.selectByVisibleText(
        '4'
    );

    await this.ddlYearTo.selectByVisibleText(
        '2026'
    );

    await this.ddlMonthTo.selectByVisibleText(
        '5'
    );

    await this.txtDescription.setValue(
        'Java Developer'
    );

    await this.txtCTC.setValue(
        '350000'
    );

    await this.btnWorkSubmit.click();

    await this.clickPopupOk();

    await this.btnContinue.click();
}

async fillEducation() {

    await this.skillDropdown.click();

    await browser.pause(2000);

    await this.bachelorOption.click();

    await this.txtInstituteName.setValue(
        'Bishop Heber College'
    );

    await this.txtPlace.setValue(
        'Trichy'
    );

    await this.txtPercentage.setValue(
        '78'
    );

    await this.ddlPassedOutYear.selectByVisibleText(
        '2024'
    );

    await this.btnEducationContinue.click();

    await this.clickPopupOk();

    console.log(
        '✅ Education Completed'
    );

    await browser.pause(5000);
}

async uploadDocuments() {

    // Resume Upload

    const resumePath = path.resolve(
        './test/data/documents/SuryaPrakash_Resume_SDE (1).docx'
    );

    const remoteResume =
        await browser.uploadFile(
            resumePath
        );

    await this.btnAttachResume.click();
    await this.resumeFileInput.waitForDisplayed({ timeout: 5000 });
    await this.resumeFileInput.setValue(
        remoteResume
    );

    await browser.pause(2000);

    await this.btnUploadResume.click();

    await this.clickPopupOk();

    // PAN Upload

    const panPath = path.resolve(
        './test/data/images/1.jpeg'
    );

    const remotePan =
        await browser.uploadFile(
            panPath
        );

    await this.btnAttachPan.click();
    await this.panFileInput.waitForDisplayed({ timeout: 5000 });
    await this.panFileInput.setValue(
        remotePan
    );

    await browser.pause(2000);

    await this.btnUploadPan.click();

    await this.clickPopupOk();

    // Aadhar Upload

    const aadharPath = path.resolve(
        './test/data/images/2.jpeg'
    );

    const remoteAadhar =
        await browser.uploadFile(
            aadharPath
        );

    await this.btnAttachAadhar.click();
    await this.aadharFileInput.waitForDisplayed({ timeout: 5000 });
    await this.aadharFileInput.setValue(
        remoteAadhar
    );

    await browser.pause(2000);

    await this.btnUploadAadhar.click();

    await this.clickPopupOk();

    // Final Continue

    await this.btnFinalContinue.scrollIntoView({
        block: 'center',
        inline: 'center'
    });

    await browser.pause(1000);

    await this.btnFinalContinue.click();

    console.log(
        '✅ Resume Uploaded'
    );

    console.log(
        '✅ PAN Uploaded'
    );

    console.log(
        '✅ Aadhar Uploaded'
    );

    await browser.pause(5000);
}


}


export default new TrainerSignupPage();

