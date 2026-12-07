import express from "express"
import validator from "../utils/validator.js"
import authController from "./../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";


const router = express.Router();

router.post("/signup", validator.validateSignup, authController.signUp);
router.post("/login", validator.validateLogin, authController.login);
router.post("/logout", authMiddleware, authController.logout)
router.post("/refreshtoken", validator.validateRefreshToken, authController.refreshToken)

export default router