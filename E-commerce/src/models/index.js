import mongoose from "mongoose";

import userSchema from "./userModel.js";
import userAddressSchema from "./userAddressModel.js";
import tokenSchema from "./tokenModel.js";
import sessionSchema from "./sessionModel.js";



const User = mongoose.model("User", userSchema);
const UserAddress = mongoose.model("UserAddress", userAddressSchema);
const Token = mongoose.model("Token", tokenSchema);
const Session = mongoose.model("Session", sessionSchema);


export {
    User,
    UserAddress,
    Token,
    Session
};