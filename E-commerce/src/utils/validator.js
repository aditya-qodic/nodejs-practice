import Joi from "joi";
import helpers from "./helpers.js";
import responseMessage from "./responseMessage.js";


/*
Reusable Validate Function
*/

function validate(schema, property = "body") {
    return (req, res, next) => {
        const { error, value } = schema.validate(req[property], {
            abortEarly: false,
            stripUnknown: true
        });

        if (error) {
            const validationError = helpers.createError(
                responseMessage.Error.INVALID_INPUT
            );

            validationError.details = error.details.map(
                (item) => item.message
            );

            return next(validationError);
        }

        if (property === "query") {
            req.validatedQuery = value;
        } else {
            req[property] = value;
        }

        next();
    };
}
/*
###################  AUTH SCHEMA  ############
*/

// Signup Schema

const signupSchema = Joi.object({
    fullName: Joi.string().trim().required(),
    email: Joi.string().trim().lowercase().email().required(),
    password: Joi.string().required(),
    phone: Joi.string().required()
});


// Login Schema

const loginSchema = Joi.object({
    email: Joi.string().trim().lowercase().email().required(),
    password: Joi.string().required()
});

// Logout Schema
const refreshTokenSchema = Joi.object({
    refreshToken: Joi.string().required()
});




/*
###################  User SCHEMA  ############
*/

// Add User Schema

const addUserSchema = Joi.object({
    fullName: Joi.string().trim().required(),

    email: Joi.string()
        .trim()
        .lowercase()
        .email()
        .required(),

    password: Joi.string().required(),

    phone: Joi.string().trim().required(),

    role: Joi.string()
        .valid("USER", "ADMIN")
        .default("USER")
});

// Add Bulk Users Schema
const addBulkUsersSchema = Joi.object({
    users: Joi.array()
        .items(
            Joi.object({
                fullName: Joi.string().trim().required(),
                email: Joi.string().trim().lowercase().email().required(),
                password: Joi.string().required(),
                phone: Joi.string().trim().required(),
                role: Joi.string()
                    .valid("USER", "ADMIN")
                    .default("USER")
            })
        )
        .min(1)
        .required()
});
// Update the user through admin 
const updateUserSchema = Joi.object({
    fullName: Joi.string().trim(),
    email: Joi.string().trim().lowercase().email(),
    phone: Joi.string().trim(),
    role: Joi.string().valid("USER", "ADMIN")
}).min(1).required();



const userIdSchema = Joi.object({
    userId: Joi.string().hex().length(24).required()
});


// Update Profile Schema
const updateProfileSchema = Joi.object({
    fullName: Joi.string().trim(),
    email: Joi.string().trim().lowercase().email(),
    phone: Joi.string().trim()
}).min(1).required();


// Search schema
const searchUsersSchema = Joi.object({
    search: Joi.string().trim().min(1),
    email: Joi.string().trim().min(1),
    fullName: Joi.string().trim().min(1)
}).min(1);

/*
###################  Create Validation Middleware  ############
*/


const validateSignup = validate(signupSchema);
const validateLogin = validate(loginSchema);
const validateRefreshToken = validate(refreshTokenSchema);
const validateAddUser = validate(addUserSchema);
const validateAddBulkUsers = validate(addBulkUsersSchema);
const validateUpdateUser = validate(updateUserSchema);
const validateUserId = validate(userIdSchema, "params");
const validateUpdateProfile = validate(updateProfileSchema);
const validateSearchUsers = validate(searchUsersSchema, "query");


export default {
    validateSignup,
    validateLogin,
    validateRefreshToken,
    validateAddUser,
    validateAddBulkUsers,
    validateUpdateUser,
    validateUserId,
    validateUpdateProfile,
    validateSearchUsers
};