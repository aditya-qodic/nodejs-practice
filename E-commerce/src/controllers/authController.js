import authService from "../services/authService.js";
import responseHandler from "../utils/responseHandler.js";
import responseMessage from "../utils/responseMessage.js";
import helpers from "../utils/helpers.js";

async function signUp(req, res, next) {
    try {
        const payload = {
            fullName: req.body.fullName,
            email: req.body.email,
            password: req.body.password,
            phone: req.body.phone
        };

        const requestInfo = helpers.getRequestInfo(req);

        const result = await authService.signUpService(payload, requestInfo);

        return responseHandler.sendSuccess(
            res,
            responseMessage.Success.USER_REGISTERED,
            result
        );

    } catch (error) {
        next(error);
    }
}

async function login(req, res, next) {
    try {
        const payload = {
            email: req.body.email,
            password: req.body.password
        };

        const requestInfo = helpers.getRequestInfo(req);

        const result = await authService.loginService(payload, requestInfo);
        console.log(result)
        return responseHandler.sendSuccess(
            res,
            responseMessage.Success.LOGIN_SUCCESS,
            result
        );

    } catch (error) {
        next(error);
    }
}


// Logout controller
async function logout(req, res, next) {
    try {
        const payload = {
            userId: req.auth.userId,
            sessionId: req.auth.sessionId
        };

        const result = await authService.logoutService(payload);

        return responseHandler.sendSuccess(
            res,
            responseMessage.Success.LOGOUT_SUCCESS,
            result
        );

    } catch (error) {
        next(error);
    }
}

async function refreshToken(req, res, next) {
    try {

        const payload = {
            refreshToken: req.body.refreshToken
        };

        const result = await authService.refreshTokenService(payload);

        return responseHandler.sendSuccess(
            res,
            responseMessage.Success.TOKEN_REFRESHED,
            result
        );

    } catch (error) {
        next(error);
    }
}


export default {
    signUp,
    login,
    logout,
    refreshToken
};