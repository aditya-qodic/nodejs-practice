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
    return await User.findById(userId).select("-password");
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

async function updateUserById(userId, updateData) {
    return await User.findByIdAndUpdate(
        userId,
        { $set: updateData },
        {
            new: true,
            runValidators: true
        }
    ).select("-password");
}


async function searchUsers(searchData) {

    const query = {};

    if (searchData.search) {
        query.$or = [
            { fullName: { $regex: searchData.search, $options: "i" } },
            { email: { $regex: searchData.search, $options: "i" } }
        ];
    }

    if (searchData.email) {
        query.email = {
            $regex: searchData.email,
            $options: "i"
        };
    }

    if (searchData.fullName) {
        query.fullName = {
            $regex: searchData.fullName,
            $options: "i"
        };
    }

    return await User.find(query).select("-password");
}

export default {
    userExists,
    createUser,
    getAllUsers,
    findExistingEmails,
    createBulkUsers,
    findUserById,
    updateUser,
    deleteUser,
    updateUserById,
    searchUsers
};