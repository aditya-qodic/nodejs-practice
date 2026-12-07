import express from "express";
import authRoute from "./authRoute.js";
import userRoute from "./userRoute.js"


const router = express.Router();
console.log("come in route")

router.use('/auth',authRoute)
router.use('/users',userRoute)

export default router;