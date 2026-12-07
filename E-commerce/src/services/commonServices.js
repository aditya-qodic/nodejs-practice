import userRepository from "../repositories/userRepository.js";
import responseMessage from "../utils/responseMessage.js";
import helpers from "../utils/helpers.js";

async function checkUserEmailExists(email) {
    const userExists = await userRepository.userExists(email);

    if (userExists) {
        throw helpers.createError(responseMessage.Error.USER_EMAIL_EXIST);
    }
}

async function checkBulkUserEmailsExist(emails) {
    const existingEmails = await userRepository.findExistingEmails(emails);

    if (existingEmails.length > 0) {
        throw helpers.createError({
            message: `The following email addresses already exist: ${existingEmails.join(", ")}`,
            statusCode: 409,
            type: "USER_EMAIL_EXIST"
        });
    }
}

export default {
    checkUserEmailExists,
    checkBulkUserEmailsExist
};