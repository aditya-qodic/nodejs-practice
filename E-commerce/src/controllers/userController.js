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

export default {
    getAllUsers,
    addUser,
    addBulkUsers,
    updateUser,
    deleteUser
};