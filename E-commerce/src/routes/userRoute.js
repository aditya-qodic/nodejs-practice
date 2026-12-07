import express from "express"
import validator from "../utils/validator.js"
import userController from "../controllers/userController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";


const router = express.Router();
// this api to get all the user details only for admin 
router.get("/alluser", authMiddleware, adminMiddleware, userController.getAllUsers);


// return user details for  admin only 
router.get("/profile/:userId", authMiddleware, adminMiddleware, validator.validateUserId, userController.getUserById);

// this is api do search for email or fullNam support only admin
router.get("/search", authMiddleware, adminMiddleware, validator.validateSearchUsers, userController.searchUsers);

// this is api is for the add one user support only for admin
router.post("/addUser", authMiddleware, adminMiddleware, validator.validateAddUser, userController.addUser);


// this api is for add the bulk user support only for the admin 
router.post("/bulk", validator.validateAddBulkUsers, authMiddleware, adminMiddleware, userController.addBulkUsers)


// This route is for admin to update the any user profile along with role and isactive 
router.put("/updateuser/:userId", authMiddleware, adminMiddleware, validator.validateUserId, validator.validateUpdateUser, userController.updateUser);


// this api is for inactive user supprot only admin 
router.delete("/deleteuser/:userId", authMiddleware, adminMiddleware, validator.validateUserId, userController.deleteUser);


// This route is for updating self profile 
router.put("/updateprofile", authMiddleware, validator.validateUpdateProfile, userController.updateProfile);


export default router