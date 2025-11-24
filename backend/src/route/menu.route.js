import express from "express"
import * as menuController from "../controller/menu.controller.js"

const menuRoute = express.Router();

menuRoute.get("/", menuController.getMenu);
menuRoute.post("/", menuController.postMenu);
menuRoute.put("/:id", menuController.putMenu);
menuRoute.delete("/:id", menuController.deleteMenu);

export default menuRoute;