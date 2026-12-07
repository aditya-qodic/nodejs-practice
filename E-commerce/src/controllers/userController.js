import userService from "../services/userService.js";
import responseHandler from "../utils/responseHandler.js";
import responseMessage from "../utils/responseMessage.js";

const { Success } = responseMessage;

async function getAllUsers(req, res, next) {
    try {
        const users = await userService.getAllUsersService();

        return responseHandler.sendSuccess(
            res,
            Success.USERS_FETCHED,
            users
        );
    } catch (error) {
        next(error);
    }
}

async function addUser(req, res, next) {
    try {
        const result = await userService.addUserService(req.body);

        return responseHandler.sendSuccess(
            res,
            Success.USER_CREATED,
            result
        );
    } catch (error) {
        next(error);
    }
}


// Add Bulk Users
async function addBulkUsers(req, res, next) {
    try {
        const result = await userService.addBulkUsersService(req.body.users);

        return responseHandler.sendSuccess(
            res,
            Success.BULK_USERS_CREATED,
            result
        );
    } catch (error) {
        next(error);
    }
}

async function updateUser(req, res, next) {
    try {
        const result = await userService.updateUserService(
            req.params.userId,
            req.body
        );

        return responseHandler.sendSuccess(
            res,
            Success.USER_UPDATED,
            result
        );
    } catch (error) {
        next(error);
    }
}


async function deleteUser(req, res, next) {
    try {
        const result = await userService.deleteUserService(req.params.userId);

        return responseHandler.sendSuccess(
            res,
            Success.USER_DELETED,
            result
        );
    } catch (error) {
        next(error);
    }
}

async function updateProfile(req, res, next) {
    try {
        const userId = req.auth.userId;

        const updatedUser = await userService.updateProfile(
            userId,
            req.body
        );

        return responseHandler.sendSuccess(
            res,
            responseMessage.Success.USER_PROFILE_UPDATED,
            updatedUser
        );

    } catch (error) {
        next(error);
    }
}

async function getUserById(req, res, next) {
    try {
        const userId = req.params.userId;

        const user = await userService.getUserById(userId);

        return responseHandler.sendSuccess(
            res,
            responseMessage.Success.USER_FETCHED,
            user
        );

    } catch (error) {
        next(error);
    }
}

async function searchUsers(req, res, next) {
    try {
        const users = await userService.searchUsers(req.validatedQuery);

        return responseHandler.sendSuccess(
            res,
            responseMessage.Success.USERS_FETCHED,
            users
        );

    } catch (error) {
        next(error);
    }
}

export default {
    getAllUsers,
    addUser,
    addBulkUsers,
    updateUser,
    deleteUser,
    updateProfile,
    getUserById,
    searchUsers
};