import express from "express"
import * as carController from "../controller/car.controller.js"
import { uploadTo } from "../middleware/upload.js";

const carRoute = express.Router();

carRoute.get("/top-car", carController.getTopCar);

carRoute.get("/tim-xe" , carController.searchCar);

carRoute.get("/", carController.getAllCars);

carRoute.get("/chi-tiet-xe/:slug", carController.getCarById);

carRoute.get("/listCar", carController.fetchAllCar);

carRoute.post("/", uploadTo("cars").fields([
    {
        name: "thumbnail", maxCount:1
    },
    {
        name: "images", maxCount: 5
    },
]) ,carController.postCar);

carRoute.put("/:id", uploadTo("cars").fields([
    {
        name: "thumbnail", maxCount: 1
    },
    {
        name: "images", maxCount: 5
    },
]) ,carController.putCar);

carRoute.delete("/:id", carController.deleteCar);

export default carRoute;