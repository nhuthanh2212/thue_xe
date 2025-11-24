import express from "express"
import * as brandController from "../controller/brand.controller.js"
import { uploadTo } from "../middleware/upload.js";

const brandRoute = express.Router();

brandRoute.get("/", brandController.getBrands);
brandRoute.post("/", uploadTo("brand").single("thumbnail"), brandController.postBrand);
brandRoute.put("/:id", uploadTo("brand").single("thumbnail"), brandController.putBrand);
brandRoute.delete("/:id", brandController.deleteBrand);

export default brandRoute;