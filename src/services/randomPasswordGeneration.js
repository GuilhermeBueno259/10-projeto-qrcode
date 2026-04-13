export const generateRandomPassword = () => {
    let generatedPassword = "";

    for (let i = 0; i < process.env.PASSWORD_LENGTH; i++) {
        let invalidCharacter = false;
        let randomGeneratedInteger = 0;
        do {
            let arrayOfRandomIntegers = crypto.getRandomValues(new Uint8Array(1));
            randomGeneratedInteger = arrayOfRandomIntegers.at(0);

            invalidCharacter = randomGeneratedIntegerIsValid(randomGeneratedInteger);
        } while (invalidCharacter);

        generatedPassword += String.fromCharCode(randomGeneratedInteger);
    }

    return generatedPassword;
}

function randomGeneratedIntegerIsValid(randomGeneratedInteger) {
    let utilizeUppercaseLetters = process.env.UPPERCASE_LETTERS == "true";
    let utilizeLowercaseLetters = process.env.LOWERCASE_LETTERS == "true";
    let utilizeNumbers = process.env.NUMBERS == "true";
    let utilizeSpecialCharacters = process.env.SPECIAL_CHARACTERS == "true";

    return (!utilizeUppercaseLetters && randomGeneratedInteger >= 65 && randomGeneratedInteger <= 90) ||
        (!utilizeLowercaseLetters && randomGeneratedInteger >= 97 && randomGeneratedInteger <= 122) ||
        (!utilizeNumbers && randomGeneratedInteger >= 48 && randomGeneratedInteger <= 57) ||
        (!utilizeSpecialCharacters &&
            (
                randomGeneratedInteger >= 33 &&
                randomGeneratedInteger <= 47
            ) ||
            (
                randomGeneratedInteger >= 58 &&
                randomGeneratedInteger <= 64
            ) || (
                randomGeneratedInteger >= 91 &&
                randomGeneratedInteger <= 96
            ) || (
                randomGeneratedInteger >= 123 &&
                randomGeneratedInteger <= 126
            )
        ) ||
        randomGeneratedInteger >= 127 ||
        (randomGeneratedInteger >= 0 && randomGeneratedInteger <= 32);
}
