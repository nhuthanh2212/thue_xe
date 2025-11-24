import express from "express"
import * as userController from "../controller/user.controller.js"
import { authMiddleware } from "../middleware/user.js";


const userRoute = express.Router();

userRoute.post("/login", userController.postLogin);
userRoute.post("/register",userController.postRegister);
userRoute.get("/verify-email", userController.verifyEmail);
userRoute.post("/sendEmail-OTP", userController.sendEmailOTP);
userRoute.post("/reset-password", userController.resetPassword);

userRoute.get("/profile", authMiddleware, userController.getInformation)
userRoute.post("/createProfile", authMiddleware, userController.createProfile)
userRoute.put("/putProfile", authMiddleware, userController.updateProfile)

export default userRoute;