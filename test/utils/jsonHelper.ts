import fs from 'fs';
import path from 'path';

const studentFilePath = path.resolve(
    './constants/jsons/studentData.json'
);

const trainerFilePath = path.resolve(
    './constants/jsons/trainerData.json'
);

export class JsonHelper {

    static save(
        key: string,
        value: string
    ) {

        let data: any = {};

        if (fs.existsSync(studentFilePath)) {

            const content =
                fs.readFileSync(
                    studentFilePath,
                    'utf8'
                );

            if (content.trim()) {

                data = JSON.parse(content);
            }
        }

        data[key] = value;

        fs.writeFileSync(
            studentFilePath,
            JSON.stringify(
                data,
                null,
                2
            )
        );
    }

    static getData() {

        if (!fs.existsSync(studentFilePath)) {

            return {};
        }

        const content =
            fs.readFileSync(
                studentFilePath,
                'utf8'
            );

        if (!content.trim()) {

            return {};
        }

        return JSON.parse(content);
    }

    static saveTrainer(
        key: string,
        value: string
    ) {

        let data: any = {};

        if (fs.existsSync(trainerFilePath)) {

            const content =
                fs.readFileSync(
                    trainerFilePath,
                    'utf8'
                );

            if (content.trim()) {

                data = JSON.parse(content);
            }
        }

        data[key] = value;

        fs.writeFileSync(
            trainerFilePath,
            JSON.stringify(
                data,
                null,
                2
            )
        );
    }

    static getTrainerData() {

        if (!fs.existsSync(trainerFilePath)) {

            return {};
        }

        const content =
            fs.readFileSync(
                trainerFilePath,
                'utf8'
            );

        if (!content.trim()) {

            return {};
        }

        return JSON.parse(content);
    }
}