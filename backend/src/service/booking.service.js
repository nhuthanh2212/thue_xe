import crypto from "crypto";
import axios from "axios";
import { Op } from "sequelize";
import { User } from "../models/user.model.js";
import { Booking } from "../models/booking.model.js";
import { Car } from "../models/car.model.js";
import { Information } from "../models/information.mode.js";
import { Assess } from "../models/assess.model.js";
import { Comment } from "../models/comment.model.js";
import sequelize from "../config/dbConnection.js";

// Hàm tạo thanh toán momo
export const createMomoPayment = async ({ amount, orderId, extraData }) => {
  const endpoint = "https://test-payment.momo.vn/v2/gateway/api/create";

  const partnerCode = "MOMO";
  const accessKey = "F8BBA842ECF85";
  const secretKey = "K951B6PE1waDMi640xX08PD3vg6EkVlz";

  const requestId = `${orderId}-${Date.now()}`;
  const orderInfo = `Thanh toán đặt xe`;
  const redirectUrl = "http://localhost:5173/nhan-xe";
  const ipnUrl = "http://localhost:3000/booking/momo/ipn";

  // chữ ký MoMo yêu cầu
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
    autoCapture: true,
    signature,
  };

  const response = await axios.post(endpoint, body);
  return response.data;
};



export const getBookingByUser = async (user_id) => {
  const user = await User.findByPk(user_id);
  if(!user) throw new Error("Tại Khoản Không Tồn Tại");
  const bookings = await Booking.findAll({
    where: {
      user_id: user.id,
    },
    include: [
      {
        model: Car,
       
        attributes: ["carName", "slug", "thumbnail"],
      }
    ],
    order: [["createdAt", "DESC"]],
  });
  return bookings;
}

export const getNhanXeByUser = async (user_id) => {
  // Check user tồn tại
  const user = await User.findByPk(user_id);
  if (!user) throw new Error("Tài khoản không tồn tại");

  const today = new Date();  
  today.setHours(0, 0, 0, 0); // reset giờ để so sánh chính xác
  
  
  // Lấy các booking hợp lệ
  const bookings = await Booking.findAll({
    where: {
      user_id: user.id,
      status: { [Op.ne]: 0 },               // Không lấy booking đã hủy
      start_date: { [Op.gte]: today },      // Không lấy booking đã quá ngày nhận xe
    },
    include: [
      {
        model: Car,
       
        attributes: ["carName", "slug", "thumbnail"],
      }
    ],
    order: [["createdAt", "DESC"]],
  });

  
  return bookings;
};

export const createRatingComment = async (user_id, car_id, rating, content) => {
  const transaction = await sequelize.transaction();

  try {
    
    const userInfo = await Information.findOne({
      where: { user_id },
      transaction
    });

    if (!userInfo) {
      throw new Error("Không tìm thấy thông tin người dùng (Information)");
    }

    // 2. Tạo đánh giá sao
    const ratingRecord = await Assess.create(
      {
        user_id,
        car_id,
        star: rating,
      },
      { transaction }
    );

    // 3. Tạo comment
    const commentRecord = await Comment.create(
      {
        car_id,
        info_id: userInfo.id,  
        content,
      },
      { transaction }
    );

    await transaction.commit();

    return {
      success: true,
      rating: ratingRecord,
      comment: commentRecord,
    };
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};