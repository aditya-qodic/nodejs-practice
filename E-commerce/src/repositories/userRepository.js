import { User } from "../models/index.js";

async function userExists(email) {
    console.log(email);
    console.log("Come in the userExists function");
    return await User.findOne({ email });
}

async function createUser(payload) {
    console.log("Come in the createUser function");
    return User.create(payload);
}

async function getAllUsers() {
    return await User.find().select("-password").lean();
}

async function findExistingEmails(emails) {
    const users = await User.find({
        email: { $in: emails }
    }).select("email").lean();

    return users.map(user => user.email);
}

async function createBulkUsers(users) {
    return User.insertMany(users);
}

async function findUserById(userId) {
    return User.findById(userId);
}

async function updateUser(userId, payload) {
    return User.findByIdAndUpdate(
        userId,
        { $set: payload },
        {
            new: true,
            runValidators: true
        }
    );
}

async function deleteUser(userId) {
    return User.findByIdAndUpdate(
        userId,
        { $set: { isActive: false } },
        {
            new: true,
            runValidators: true
        }
    );
}

export default {
    userExists,
    createUser,
    getAllUsers,
    findExistingEmails,
    createBulkUsers,
    findUserById,
    updateUser,
    deleteUser
};