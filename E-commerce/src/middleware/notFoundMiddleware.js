import responseMessage from "../utils/responseMessage.js";

const notFoundMiddleware = (req, res, next) => {
    const error = new Error(responseMessage.Error.ROUTE_NOT_FOUND.message);

    error.statusCode = responseMessage.Error.ROUTE_NOT_FOUND.statusCode;
    error.type = responseMessage.Error.ROUTE_NOT_FOUND.type;

    next(error);
};

export default notFoundMiddleware;