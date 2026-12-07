const responseMessage = {
    Error: {
        DEFAULT: {
            statusCode: 500,
            message: "Something went wrong.",
            type: "DEFAULT"
        },
        FORBIDDEN: {
            statusCode: 403,
            type: "FORBIDDEN",
            message: "You are not authorized to access this resource."
        },
        USER_EMAIL_EXIST: {
            statusCode: 409,
            message: "User Email already exists.",
            type: "USER_EMAIL_ALREADY_EXIST"
        },
        INVALID_TOKEN: {
            statusCode: 401,
            message: "Invalid or expired access token.",
            type: "INVALID_TOKEN"
        },
        MISSING_TOKEN: {
            statusCode: 401,
            message: "Access token is required.",
            type: "MISSING_TOKEN"
        },
        INVALID_CREDENTIALS: {
            statusCode: 401,
            message: "Invalid email or password.",
            type: "INVALID_CREDENTIALS"
        },
        ROUTE_NOT_FOUND: {
            statusCode: 404,
            message: "Requested route not found.",
            type: "ROUTE_NOT_FOUND"
        },
        INVALID_REFRESH_TOKEN: {
            statusCode: 401,
            message: "Invalid or expired refresh token.",
            type: "INVALID_REFRESH_TOKEN"
        },
        USER_NOT_FOUND: {
            statusCode: 404,
            type: "USER_NOT_FOUND",
            message: "User not found."
        },
        USER_INACTIVE: {
            statusCode: 403,
            type: "USER_INACTIVE",
            message: "This user account is inactive."
        },
        INVALID_INPUT: {
            statusCode: 400,
            type: "INVALID_INPUT",
            message: "Invalid input. Please check the provided data."
        },
    },

    Success: {
        USER_REGISTERED: {
            statusCode: 201,
            message: "User registered successfully.",
            type: "USER_REGISTERED"
        },
        LOGIN_SUCCESS: {
            statusCode: 200,
            message: "User login successfully.",
            type: "LOGIN_SUCCESSFULLY"
        },
        LOGOUT_SUCCESS: {
            statusCode: 200,
            message: "User logged out successfully.",
            type: "LOGOUT_SUCCESSFULLY"
        },
        TOKEN_REFRESHED: {
            statusCode: 200,
            message: "Tokens refreshed successfully.",
            type: "TOKEN_REFRESHED"
        },
        USERS_FETCHED: {
            statusCode: 200,
            message: "Users fetched successfully.",
            type: "USERS_FETCHED"
        },
        USER_CREATED: {
            statusCode: 201,
            message: "User created successfully.",
            type: "USER_CREATED"
        },
        BULK_USERS_CREATED: {
            statusCode: 201,
            message: "Bulk users created successfully.",
            type: "BULK_USERS_CREATED"
        },
        USER_UPDATED: {
            statusCode: 200,
            message: "User updated successfully.",
            type: "USER_UPDATED"
        },
        USER_DELETED: {
            statusCode: 200,
            message: "User deleted successfully.",
            type: "USER_DELETED"
        },
        USER_PROFILE_UPDATED: {
            statusCode: 200,
            type: "USER_PROFILE_UPDATED",
            message: "User profile updated successfully."
        },
        USER_FETCHED: {
            statusCode: 200,
            type: "USER_FETCHED",
            message: "User fetched successfully."
        }
    }
};

export default responseMessage;