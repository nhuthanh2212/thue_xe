import express from "express"
import * as bannerController from "../controller/banner.controller.js"
import { uploadTo } from "../middleware/upload.js";
const bannerRoute = express.Router();

bannerRoute.get("/", bannerController.getBanners );
bannerRoute.post("/",uploadTo("banner").single("thumbnail"), bannerController.postBanner);
bannerRoute.put("/:id",uploadTo("banner").single("thumbnail"), bannerController.putBanner);
bannerRoute.delete("/:id", bannerController.deleteBanner);

export default bannerRoute;