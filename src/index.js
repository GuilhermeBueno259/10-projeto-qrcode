import prompt from "prompt";
import chalk from "chalk";
import { generateRandomPassword } from "./services/randomPasswordGeneration.js";
import { generateQRCodeFromValidURL } from "./services/qrcodeGeneration.js";

const schema = {
    properties: {
        selectedOption: {
            description: chalk.blue("Choose the tool (1 - QRCode, 2 - Password)"),
            pattern: /^[1|2]/,
            message: "The selected option must be only 1 or 2"
        }
    }
}

prompt.start();

prompt.get(schema, function (_, result) {
    const selectedOption = result.selectedOption;

    if (selectedOption == 1) {
        generateQRCodeFromValidURL();
    } else {
        const generatedPassword = generateRandomPassword();
        console.log(chalk.blue(`Generated password: ${generatedPassword}`));
    }
});
