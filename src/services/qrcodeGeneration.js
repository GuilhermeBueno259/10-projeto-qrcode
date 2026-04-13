import prompt from "prompt";
import chalk from "chalk";
import qrcodeTerminal from "qrcode-terminal";

export const generateQRCodeFromValidURL = () => {
    const qRCodeSchema = {
        properties: {
            QRCodeURL: {
                pattern: /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([\/\w .-]*)*\/?$/,
                description: chalk.blue("Type the URL to generate the QRCode"),
                message: "Type a valid URL"
            }
        }
    };

    prompt.get(qRCodeSchema, function (_, result) {
        qrcodeTerminal.generate(result.QRCodeURL);
    });
}
