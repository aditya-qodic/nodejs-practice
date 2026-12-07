function sendSuccess(res, successMessage, data = {}) {
    return res.status(successMessage.statusCode).json({
        success: true,
        statusCode: successMessage.statusCode,
        message: successMessage.message,
        type: successMessage.type,
        data
    });
}

function sendError(res, error) {
    return res.status(error.statusCode || 500).json({
        success: false,
        statusCode: error.statusCode || 500,
        message: error.message || "Something went wrong.",
        type: error.type || "DEFAULT"
    });
}

export default {
    sendSuccess,
    sendError
};