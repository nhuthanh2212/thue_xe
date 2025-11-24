import * as bookingService from "../service/booking.service.js";

export const createBookingWithPayment = async (req, res) => {
  try {
    const data = req.body;
    const result = await bookingService.createBookingWithPayment(data);
   
    
    res.status(201).json({
      success: true,
      ...result,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Lỗi tạo thanh toán" });
  }
};

export const momoIPN = async (req, res) => {
  bookingService.handleMomoIPN(req, res);
};


export const getBookingByUser = async (req, res) => {
  try {
    const user_id = req.query.user_id;
    const booking = await bookingService.getBookingByUser(user_id);
    res.status(200).json({ success: true, data: booking})
  } catch (error) {
    res.status(400).json({ success: false, message: error.message});
  }
}