import responseHandler from "../utils/responseHandler.js";
import responseMessage from "../utils/responseMessage.js";

const errorMiddleware = (error, req, res, next) => {

    console.log("Original Error:", error);
    console.log("Error Name:", error.name);
    console.log("Error Message:", error.message);
    console.log("Error Status:", error.statusCode);
    console.log("Error Code:", error.code);

    // MongoDB duplicate key error
    if (error.code === 11000) {
        error.statusCode = 409;
        error.message = "A record with this value already exists.";
        error.type = "DUPLICATE_KEY";
    }

    // Mongoose validation error
    else if (error.name === "ValidationError") {
        error.statusCode = 400;
        error.type = "VALIDATION_ERROR";
    }

    // Invalid MongoDB ObjectId
    else if (error.name === "CastError") {
        error.statusCode = 400;
        error.message = `Invalid value for ${error.path}`;
        error.type = "INVALID_ID";
    }

    // Invalid JSON request
    else if (error instanceof SyntaxError && error.status === 400) {
        error.statusCode = 400;
        error.message = "Invalid JSON request body.";
        error.type = "INVALID_JSON";
    }

    // Default server error
    else if (!error.statusCode || error.statusCode >= 500) {
        error.statusCode = responseMessage.Error.DEFAULT.statusCode;
        error.message = responseMessage.Error.DEFAULT.message;
        error.type = responseMessage.Error.DEFAULT.type;
    }

    return responseHandler.sendError(res, error);
};

export default errorMiddleware;