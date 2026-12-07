import userRepository from "../repositories/userRepository.js";
import helpers from "../utils/helpers.js";
import commonService from "./commonServices.js";
import responseMessage from "../utils/responseMessage.js";


// Get All Users service
async function getAllUsersService() {
    const users = await userRepository.getAllUsers();

    return users;
}


// Add User service
async function addUserService(payload) {

    // Check whether email already exists
    await commonService.checkUserEmailExists(payload.email);

    // Hash password
    const hashedPassword = await helpers.hashPassword(payload.password);

    // Prepare user data
    const userData = {
        fullName: payload.fullName,
        email: payload.email,
        password: hashedPassword,
        phone: payload.phone,
        role: payload.role
    };

    // Create user
    const result = await userRepository.createUser(userData);

    // Remove password from response
    const user = result.toObject();
    delete user.password;

    return user;
}

async function addBulkUsersService(users) {
    // Check for duplicate emails within the request
    const emails = users.map(user => user.email);
    const uniqueEmails = new Set(emails);

    if (uniqueEmails.size !== emails.length) {
        throw helpers.createError({
            message: "Duplicate email addresses found in the request.",
            statusCode: 409,
            type: "DUPLICATE_EMAIL"
        });
    }

    // Check whether any email already exists in the database
    await commonService.checkBulkUserEmailsExist(emails);

    // Hash all passwords
    const userData = await Promise.all(
        users.map(async user => ({
            fullName: user.fullName,
            email: user.email,
            password: await helpers.hashPassword(user.password),
            phone: user.phone,
            role: user.role
        }))
    );

    // Create users in bulk
    const result = await userRepository.createBulkUsers(userData);

    // Remove passwords from the response
    return result.map(user => {
        const userObject = user.toObject();
        delete userObject.password;
        return userObject;
    });
}

async function updateUserService(userId, payload) {
    const user = await userRepository.findUserById(userId);

    if (!user) {
        throw helpers.createError({
            statusCode: 404,
            message: "User not found.",
            type: "USER_NOT_FOUND"
        });
    }

    // Check whether the new email belongs to another user
    if (payload.email && payload.email !== user.email) {
        await commonService.checkUserEmailExists(payload.email);
    }

    const updatedUser = await userRepository.updateUser(userId, payload);

    const userObject = updatedUser.toObject();
    delete userObject.password;

    return userObject;
}

async function deleteUserService(userId) {
    const user = await userRepository.findUserById(userId);

    if (!user) {
        throw helpers.createError({
            statusCode: 404,
            message: "User not found.",
            type: "USER_NOT_FOUND"
        });
    }

    if (!user.isActive) {
        throw helpers.createError({
            statusCode: 400,
            message: "User is already inactive.",
            type: "USER_ALREADY_INACTIVE"
        });
    }

    const deletedUser = await userRepository.deleteUser(userId);

    const userObject = deletedUser.toObject();
    delete userObject.password;

    return userObject;
}

async function updateProfile(userId, updateData) {

    const user = await userRepository.findUserById(userId);

    if (!user) {
        throw createError(responseMessage.Error.USER_NOT_FOUND);
    }

    if (updateData.email) {
        const existingUser = await userRepository.userExists(
            updateData.email
        );

        if (existingUser && existingUser._id.toString() !== userId.toString()) {
            throw createError(responseMessage.Error.USER_EMAIL_EXIST);
        }
    }

    const updatedUser = await userRepository.updateUserById(
        userId,
        updateData
    );

    return updatedUser;
}

async function getUserById(userId) {

    const user = await userRepository.findUserById(userId);

    if (!user) {
        throw createError(responseMessage.Error.USER_NOT_FOUND);
    }

    if (!user.isActive) {
        throw createError(responseMessage.Error.USER_INACTIVE);
    }

    return user;
}

async function searchUsers(searchData) {

    const users = await userRepository.searchUsers(searchData);

    return users;
}

export default {
    getAllUsersService,
    addUserService,
    addBulkUsersService,
    updateUserService,
    deleteUserService,
    updateProfile,
    getUserById,
    searchUsers
};