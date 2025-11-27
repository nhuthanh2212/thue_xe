import bodyParser from "body-parser";
import express from "express"
import menuRoute from "./route/menu.route.js";
import cors from "cors";

import cateRoute from "./route/category.route.js";
import bannerRoute from "./route/banner.route.js";
import brandRoute from "./route/brand.route.js";
import carRoute from "./route/car.route.js";

import userRoute from "./route/user.route.js";
import BookingRoute from "./route/booking.route.js";
import ReportRoute from "./route/report.route.js";

const app =  express();
// Enable All CORS Requests
app.use(cors());
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));


app.use("/auth", userRoute)

app.use("/menu", menuRoute);
app.use("/categories", cateRoute);
app.use("/booking", BookingRoute);
app.use("/report", ReportRoute);

app.use("/uploads", express.static("uploads"));
app.use("/banners", bannerRoute);
app.use("/brands", brandRoute);
app.use("/cars", carRoute);

export default app;