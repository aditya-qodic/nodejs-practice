import express from "express"
import validator from "../utils/validator.js"
import userController from "../controllers/userController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";


const router = express.Router();

router.get("/", authMiddleware, adminMiddleware, userController.getAllUsers);

router.post("/addUser", authMiddleware, adminMiddleware, validator.validateAddUser, userController.addUser);

router.post("/bulk", validator.validateAddBulkUsers, authMiddleware, adminMiddleware, userController.addBulkUsers)

router.put("/updateuser/:userId", authMiddleware, adminMiddleware, validator.validateUserId, validator.validateUpdateUser, userController.updateUser);


router.delete("/deleteuser/:userId", authMiddleware, adminMiddleware, validator.validateUserId, userController.deleteUser);


export default router