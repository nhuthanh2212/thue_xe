import express from "express"
import * as userController from "../controller/user.controller.js"
import { authMiddleware } from "../middleware/user.js";
import { uploadProfileImages } from "../middleware/uploadProfile.js"

const userRoute = express.Router();

userRoute.post("/login", userController.postLogin);
userRoute.post("/register",userController.postRegister);
userRoute.get("/verify-email", userController.verifyEmail);
userRoute.post("/sendEmail-OTP", userController.sendEmailOTP);
userRoute.post("/reset-password", userController.resetPassword);

userRoute.get("/profile", authMiddleware, uploadProfileImages, userController.getInformation);
userRoute.post("/createProfile", authMiddleware, uploadProfileImages, userController.createProfile);
userRoute.put("/putProfile", authMiddleware, uploadProfileImages, userController.updateProfile);


//admin get all user
userRoute.get("/getAllUser", uploadProfileImages, userController.getAllUserAdmin);
userRoute.put("/activeUser/:id",  userController.activeUser);
userRoute.put("/unActiveUser/:id",  userController.unActiveUser);
userRoute.delete("/daleteUser/:id", userController.deleteUser);
export default userRoute;