import express from "express"

import * as cateController from "../controller/category.controller.js"

const cateRoute = express.Router();

cateRoute.get("/", cateController.getCategories);
cateRoute.post("/", cateController.postCate);
cateRoute.put("/:id", cateController.putCate);
cateRoute.delete("/:id", cateController.deleCate);

export default cateRoute;