import fs from 'fs';
import path from 'path';

export function saveToJson(
    filename: string,
    key: string,
    value: string
) {

    const filePath = path.resolve(
        './constants/jsons',
        filename
    );

    let existingData: Record<string, any> = {};

    if (fs.existsSync(filePath)) {

        const fileContent =
            fs.readFileSync(
                filePath,
                'utf8'
            ).trim();

        if (fileContent) {

            existingData =
                JSON.parse(fileContent);
        }
    }

    existingData[key] = value;

    fs.writeFileSync(
        filePath,
        JSON.stringify(
            existingData,
            null,
            2
        ),
        'utf8'
    );
}