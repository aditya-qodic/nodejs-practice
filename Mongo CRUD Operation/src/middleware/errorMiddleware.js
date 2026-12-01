const errorMiddleware = (error, req, res, next) => {
    console.error(error);

    // Mongoose validation error
    if (error.name === 'ValidationError') {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }

    // Invalid MongoDB ObjectId or query value
    if (error.name === 'CastError') {
        return res.status(400).json({
            success: false,
            message: `Invalid value for ${error.path}`
        });
    }

    // Invalid JSON or other bad request
    if (error instanceof SyntaxError && error.status === 400) {
        return res.status(400).json({
            success: false,
            message: 'Invalid JSON request body'
        });
    }

    return res.status(500).json({
        success: false,
        message: 'Internal server error'
    });
};

export default errorMiddleware;