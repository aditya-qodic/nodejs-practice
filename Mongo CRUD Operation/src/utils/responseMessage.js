export const ERROR = {
    DEFAULT: {
        statusCode: 500,
        customMessage: 'Something went wrong.',
        type: 'DEFAULT'
    },

    INVALID_ACCESS_TOKEN: {
        statusCode: 401,
        customMessage: 'Invalid access token.',
        type: 'INVALID_ACCESS_TOKEN'
    },

    UNAUTHORIZED_ACCESS: {
        statusCode: 403,
        customMessage: "You don't have access to perform this action.",
        type: 'UNAUTHORIZED_ACCESS'
    },

    NOT_FOUND: {
        statusCode: 404,
        customMessage: 'Resource not found.',
        type: 'NOT_FOUND'
    }
};

export const SUCCESS = {
    DEFAULT: {
        statusCode: 200,
        customMessage: 'Success',
        type: 'DEFAULT'
    },

    CREATED: {
        statusCode: 201,
        customMessage: 'Created successfully.',
        type: 'CREATED'
    },

    UPDATED: {
        statusCode: 200,
        customMessage: 'Updated successfully.',
        type: 'UPDATED'
    },

    DELETED: {
        statusCode: 200,
        customMessage: 'Deleted successfully.',
        type: 'DELETED'
    }
};