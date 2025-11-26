import express from "express"
import * as bookingController from "../controller/booking.controller.js";

const BookingRoute = express.Router();

BookingRoute.post("/create-payment-momo",bookingController.requestMomoPayment);
BookingRoute.post("/booking-success", bookingController.CreateBooKing);
BookingRoute.get("/nhan-xe", bookingController.getNhanXeByUser);
BookingRoute.get("/booking", bookingController.getBookingByUser);
BookingRoute.post("/rating-comment", bookingController.createRatingComment);

export default BookingRoute;