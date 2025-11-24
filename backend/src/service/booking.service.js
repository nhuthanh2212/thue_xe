import crypto from "crypto";
import axios from "axios";

import { Booking } from "../models/booking.model.js";
import { Payment } from "../models/payment.model.js";
import { User } from "../models/user.model.js"
import { Information } from "../models/information.mode.js"
import { Car } from "../models/car.model.js"


// Hàm tạo thanh toán momo
export const createMomoPayment = async ({ amount, orderId, bookingId }) => {
  const endpoint = "https://test-payment.momo.vn/v2/gateway/api/create";

  const partnerCode = "MOMO";
  const accessKey = "F8BBA842ECF85";
  const secretKey = "K951B6PE1waDMi640xX08PD3vg6EkVlz";

  const requestId = `${orderId}-${Date.now()}`;
  const orderInfo = `Thanh toán booking #${bookingId}`;
  const redirectUrl = "http://localhost:5173/nhan-xe";
  const ipnUrl = "http://localhost:3000/booking/momo/ipn";
  const extraData = "";
  const autoCapture = true;

  const rawSignature =
    `accessKey=${accessKey}` +
    `&amount=${amount}` +
    `&extraData=${extraData}` +
    `&ipnUrl=${ipnUrl}` +
    `&orderId=${orderId}` +
    `&orderInfo=${orderInfo}` +
    `&partnerCode=${partnerCode}` +
    `&redirectUrl=${redirectUrl}` +
    `&requestId=${requestId}` +
    `&requestType=captureWallet`;

  const signature = crypto
    .createHmac("sha256", secretKey)
    .update(rawSignature)
    .digest("hex");

  const body = {
    partnerCode,
    accessKey,
    requestId,
    amount,
    orderId,
    orderInfo,
    redirectUrl,
    ipnUrl,
    requestType: "captureWallet",
    extraData,
    autoCapture,
    signature,
    lang: "vi",
  };
 

  const response = await axios.post(endpoint, body);

  return response.data;
};


// Tạo booking + payment + return payUrl
export const createBookingWithPayment = async (data) => {
  const startDate = new Date(`${data.pickupDate} ${data.pickupTime}`);
  const endDate = new Date(`${data.returnDate} ${data.returnTime}`);
  const userId = await Information.findByPk(data.user_id);
  const totalAmount = data.deposit + data.giuCho + data.totalWithVat
  // 1. Tạo booking
  const booking = await Booking.create({
    car_id: data.carId,
    user_id: userId.user_id,
    start_date: startDate,
    end_date: endDate,
    address: data.address,
    total_amount: totalAmount,
    deposit: data.deposit,
    giucho: data.giuCho,
  });

  await Car.increment(
    { bookingCount: 1 }, 
    { where: { id: data.carId } }
  );
  
  // 2. Tạo Payment (pending)
  const payment = await Payment.create({
    booking_id: booking.id,
    amount: data.totalWithVat,
    
    method: 1,
  });

  
  // 3. Gọi momo tạo link thanh toán
  const momoRes = await createMomoPayment({
    amount: totalAmount,
    orderId: payment.id,
    bookingId: booking.id,
  });

  return {
    payUrl: momoRes.payUrl,
    bookingId: booking.id,
    paymentId: payment.id,
    qrCodeUrl: momoRes.qrCodeUrl,
    deeplink: momoRes.deeplink,
  };
};


// IPN callback từ momo
export const handleMomoIPN = async (req, res) => {
  const { orderId, resultCode } = req.body;

  try {
    const payment = await Payment.findByPk(orderId);
    if (!payment) return res.status(404).json({ message: "Payment không tồn tại" });

    const booking = await Booking.findByPk(payment.booking_id);

    // Thành công
    if (resultCode === 0) {
      await payment.update({ status: 1 });
      await booking.update({ status:  0 });
    } else {
      await payment.update({ status: 2 });
    }

    return res.status(200).json({ message: "IPN RECEIVED" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "IPN error" });
  }
};


export const getBookingByUser = async (user_id) => {
  const user = await User.findByPk(user_id);
  if(!user) throw new Error("Tại Khoản Không Tồn Tại");
  const booking = await Booking.findAll({where: {user_id: user.id}});
  return booking;
}