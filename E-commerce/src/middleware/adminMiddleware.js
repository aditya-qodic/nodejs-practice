import responseMessage from "../utils/responseMessage.js";
import constants from "../utils/constants.js";

function adminMiddleware(req, res, next) {
    try {
        if (req.auth.role !== constants.USER_ROLE.ADMIN) {
            const error = new Error(responseMessage.Error.FORBIDDEN.message);
            error.statusCode = responseMessage.Error.FORBIDDEN.statusCode;
            error.type = responseMessage.Error.FORBIDDEN.type;

            throw error;
        }

        next();
    } catch (error) {
        next(error);
    }
}

export default adminMiddleware;