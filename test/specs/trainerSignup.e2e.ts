import TrainerSignupPage from '../pageobjects/trainerSignup.page';
import { DataGenerator } from '../utils/dataGenerator';

describe('Trainer Signup Flow', function() {

    // increase timeout because the signup flow performs several waits and
    // network-driven interactions that can exceed Mocha's default timeout
    this.timeout(300000);

    it('Create Trainer Account', async function() {

        const trainer =
            DataGenerator.createTrainer();

        console.log(
            'Trainer Email:',
            trainer.email
        );

        console.log(
            'Trainer Password:',
            trainer.password
        );

        try {

            await TrainerSignupPage.open();

            console.log(
                '✅ Sign In Page Opened'
            );

            await TrainerSignupPage.clickSignupLink();

            console.log(
                '✅ Signup Link Clicked'
            );

            await TrainerSignupPage.signup(
                trainer.email,
                trainer.password
            );

            console.log(
                '✅ Signup Form Submitted'
            );

            await TrainerSignupPage.completeTrainerProfile();

            console.log(
                '✅ Basic Trainer Registration Completed'
            );

            await TrainerSignupPage.uploadDocuments();

            console.log(
                '✅ Documents Uploaded'
            );

            await browser.pause(5000);

        } catch (error) {

            console.error(
                '❌ Trainer Signup Failed',
                error
            );

            await browser.pause(10000);

            throw error;
        }
    });
});