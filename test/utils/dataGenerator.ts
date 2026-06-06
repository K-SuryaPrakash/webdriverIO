import { JsonHelper } from './jsonHelper';

export class DataGenerator {

    static createStudent() {

        const random =
            Math.floor(
                100000 +
                Math.random() * 900000
            );

        const email =
            `student${random}@yopmail.com`;

        const password =
            `Test@${random}`;

        JsonHelper.save(
            'email',
            email
        );

        JsonHelper.save(
            'password',
            password
        );

        return {
            email,
            password
        };
    }

    static createTrainer() {

        const random =
            Math.floor(
                100000 +
                Math.random() * 900000
            );

        const email =
            `trainer${random}@yopmail.com`;

        const password =
            `Test@${random}`;

        JsonHelper.saveTrainer(
            'email',
            email
        );

        JsonHelper.saveTrainer(
            'password',
            password
        );

        return {
            email,
            password
        };
    }
}