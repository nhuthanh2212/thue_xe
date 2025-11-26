
import { Booking } from "../models/booking.model.js";
import { Payment } from "../models/payment.model.js";

import { Information } from "../models/information.mode.js"
import { Car } from "../models/car.model.js"
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();


import * as bookingService from "../service/booking.service.js";

export const requestMomoPayment = async (req, res) => {
  try {
    const data = req.body;

    const totalAmount = data.deposit + data.giuCho + data.totalWithVat;

    const orderId = `ORDER-${Date.now()}`;

    // encode toàn bộ data booking gửi qua extraData
    const extraData = Buffer.from(JSON.stringify(data)).toString("base64");

    const momoRes = await bookingService.createMomoPayment({
      amount: totalAmount,
      orderId,
      extraData,
    });

    return res.json({
      payUrl: momoRes.payUrl,
      qrCodeUrl: momoRes.qrCodeUrl,
      deeplink: momoRes.deeplink,
      orderId,
      extraData,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "MoMo create payment error" });
  }
};



export const CreateBooKing = async (req, res) => {
  try {
    const { orderId, extraData, email } = req.body;

    if (!orderId || !extraData) {
      return res.status(400).json({ message: "Thiếu orderId hoặc extraData " });
    }
    if(!email) {
      return res.status(400).json({ message: "Thiếu Gmail " });
    }

    // Giải mã extraData
    const decoded = JSON.parse(Buffer.from(extraData, "base64").toString());
   

    // Tính ngày bắt đầu/kết thúc
    const startDate = new Date(`${decoded.pickupDate} ${decoded.pickupTime}`);
    const endDate = new Date(`${decoded.returnDate} ${decoded.returnTime}`);

    // Lấy user
    const userInfo = await Information.findByPk(decoded.user_id);
    if (!userInfo) throw new Error("User info không tồn tại");

    const totalAmount = decoded.deposit + decoded.giuCho + decoded.totalWithVat;

    // Tạo booking
    const booking = await Booking.create({
      car_id: decoded.carId,
      user_id: userInfo.user_id,
      start_date: startDate,
      end_date: endDate,
      address: decoded.address,
      total_amount: totalAmount,
      deposit: decoded.deposit,
      giucho: decoded.giuCho,
      status: 1, // đã thanh toán
    });

    

    // Tăng số lần booking của xe
    await Car.increment({ bookingCount: 1 }, { where: { id: decoded.carId } });

    // Tạo payment
    const payment = await Payment.create({
      booking_id: booking.id,
      amount: decoded.totalWithVat,
      method: 1, // ví dụ 1 = MoMo
      status: 1, // thành công
    });

    const transporter = nodemailer.createTransport({
      service: "gmail",
      secure: true,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS, 
      },
    });

    await transporter.sendMail({
      from: process.env.MAIL_USER,
      to: email,
      subject: "Xác nhận thanh toán thành công",
      html: `
        <h2>Đặt xe thành công!</h2>
        <p>Mã đơn hàng: <b>${orderId}</b></p>
        <p>Xe: ${decoded.carName}</p>
        <p>Ngày nhận: ${decoded.pickupDate} ${decoded.pickupTime}</p>
        <p>Ngày trả: ${decoded.returnDate} ${decoded.returnTime}</p>
        <p>Tổng thanh toán: ${totalAmount} VND</p>
      `,
    });

    return res.status(200).json({
      message: "Đặt xe thành công",
      booking,
      payment,
    });
  } catch (err) {
    console.error("Create booking error:", err);
    return res.status(500).json({ message: "Lỗi tạo booking" });
  }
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

export const getNhanXeByUser = async (req, res) => {
  try {
    const user_id = req.query.user_id;
    const bookings = await bookingService.getNhanXeByUser(user_id);
    res.status(200).json({ success: true, data: bookings});
  } catch (error) {
    res.status(400).json({ success: false, message: error.message});
  }
}

export const createRatingComment = async ( req, res ) => {
  try {
    const { user_id, car_id, rating, comment } = req.body;
    
    const result = await bookingService.createRatingComment(user_id, car_id, rating, comment);

    res.status(201).json({
      success: true,
      data: result,
      message: "Đánh giá thành công"
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message});
  }
}