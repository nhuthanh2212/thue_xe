import express from "express"
import * as bookingController from "../controller/booking.controller.js";

const BookingRoute = express.Router();

BookingRoute.post("/bookingPayment",bookingController.createBookingWithPayment);
BookingRoute.post("/momo/ipn", bookingController.momoIPN);
BookingRoute.get("/booking", bookingController.getBookingByUser);

export default BookingRoute;