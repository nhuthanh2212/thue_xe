import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import crypto from "crypto";
import { Information } from "../models/information.mode.js"
import { Assess } from "../models/assess.model.js"
import { Comment } from "../models/comment.model.js"
import { Booking } from "../models/booking.model.js"
import { Payment } from "../models/payment.model.js"

dotenv.config();

export const verifyEmailTemplate = (email, link) => `
    <div style="font-family:sans-serif;background:#f4f6f8;padding:30px">
    <div style="max-width:480px;margin:auto;background:white;padding:24px;border-radius:12px">
        <h2 style="text-align:center;color:#333">Xác thực Email</h2>

        <p>Chào <b>${email}</b>,</p>
        <p>Cảm ơn bạn đã đăng ký tại Thuê Xe.</p>

        <p>Nhấn vào nút bên dưới để xác thực email:</p>

        <div style="text-align:center;margin-top:20px">
        <a href="${link}" 
            style="background:#3b82f6;color:white;padding:12px 22px;border-radius:8px;
                text-decoration:none;display:inline-block;">
            Xác thực tài khoản
        </a>
        </div>

        <p style="color:#555;margin-top:20px;font-size:14px">
        Nếu bạn không yêu cầu, có thể bỏ qua email này.
        </p>
    </div>
    </div>
`;

// Gửi mail
export const sendMail = async (email, token) => {
  const link = `${process.env.FRONTEND_URL.replace(/\/$/, "")}/verify-email?token=${token}`;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    secure: true,
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS, // app password
    },
  });

  await transporter.sendMail({
    from: `"Thuê Xe Tự Lái" <${process.env.MAIL_USER}>`,
    to: email,
    subject: "Xác Thực Email Tài Khoản",
    html: verifyEmailTemplate(email, link),
  });
};


// Đăng ký
export const postRegister = async ({ email, password, confirmpassword }) => {
//   const exist = await User.findOne({ where: { email } });
//   if (exist) throw new Error("Email Đã Tồn Tại");

  if (password !== confirmpassword)
    throw new Error("Mật khẩu và xác nhận mật khẩu không khớp");

  const salt = parseInt(process.env.BCRYPT_SALT);
  const hashpassword = await bcrypt.hash(password, salt);

  // Tạo verify token
  const verifyToken = jwt.sign(
    { email },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  // Lưu user
  const user = await User.create({
    email,
    hash_pwd: hashpassword,
    email_verified: false,
    verify_token: verifyToken,
  });

  // Gửi mail
  await sendMail(email, verifyToken);

  return user;
};


// Đăng nhập
export const postLogin = async ({ email, password }) => {
  const curUser = await User.findOne({ where: { email } });
  if (!curUser) throw new Error("Chưa có Tài Khoản, Vui Lòng Đăng Ký Tài Khoản!");

  const isValidPassword = await bcrypt.compare(password, curUser.hash_pwd);
  if (!isValidPassword) throw new Error("Sai mật khẩu");

  if (!curUser.email_verified) {
    const err = new Error("EMAIL_NOT_VERIFIED");
    err.code = "EMAIL_NOT_VERIFIED";
    throw err;
  }

  // Tạo JWT đăng nhập
  const token =  jwt.sign(
    { user_id: curUser.id, email: curUser.email, role: curUser.role },
    process.env.JWT_SECRET,
    {
      algorithm: "HS256",
      expiresIn: "1d",
    }
  );

  return {
    accessToken: token,
    
  };
};


// Xác thực email
export const verifyService = async (token) => {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findOne({
      where: { email: decoded.email, verify_token: token }
    });

    if (!user) throw new Error("Token không hợp lệ hoặc user không tồn tại");

    user.email_verified = true;
    user.verify_token = null;
    await user.save();

    return true;
};




export const sendEmailOTP = async ({email}) => {
  const user = await User.findOne({where: { email }});
  if(!user) {
    throw new Error("Email Chưa được Đăng Ký");
  }
  const otp = crypto.randomInt(100000, 999999).toString();
  const expires = new Date(Date.now() + 10 * 60 * 1000);

  user.resetCode = otp;
  user.resetCodeExpires = expires;

  await user.save();

  const transporter = nodemailer.createTransport({
    service: "gmail",
    secure: true,
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS, // app password
    },
  });

  await transporter.sendMail({
    from: process.env.MAIL_USER,
    to: email,
    subject: "Mã xác nhận đổi mật khẩu",
    text: `Mã xác nhận của bạn là: ${otp}. Hết hạn sau 10 phút.`,
  });
  return true;

}

export const resetPassword = async ({ email, code, password, confirmPassword }) => {
  const user = await User.findOne({ where: { email}});
  
  if(!user) throw new Error("Email Không Tồn Tại");

  if(user.resetCode !== code){
    throw new Error("Mã Xác Nhận Không Hợp Lệ ");
  }

  if(user.resetCodeExpires < new Date()) {
    throw new Error("Đã Hết hạn Mã Xác Nhận. Vui Lòng Gửi Mã Lại! ");
  }

  if(password !== confirmPassword) {
    throw new Error("Mật Khẩu Và Mã Xác Nhận Không Trùng Khớp");
  }

  const salt = parseInt(process.env.BCRYPT_SALT);
  const hashpassword = await bcrypt.hash(password, salt);

  user.hash_pwd = hashpassword;
  user.resetCode = null;
  user.resetCodeExpires = null;
  await user.save();

  return true;
}

export const fetchInformation = async (userID) => {
  const infor = await Information.findOne({ where: { user_id: userID } });
  
  if (!infor) throw new Error("Không Có Thông Tin Cá Nhân");

  return infor;
};

export const createProfileService = async (user_id, data) => {
  const exists = await User.findOne({ where: { id: user_id } });
  
  if (!exists) throw new Error("Chưa Có Tài Khoản");
 
  

  const profile = await Information.create({ user_id, ...data });
  return profile;
};

export const updateProfileService = async ( user_id, data) => {
  const profile = await Information.findOne({ where: { user_id } });
  if (!profile) throw new Error("Profile not found");

  await profile.update(data);
  return profile;
};

// admin
export const fetchAddUser = async () => {
  const infor = await Information.findAll({include: {
      model: User,
      attributes: ["email","id"],
    },
      order: [[ "createdAt", "DESC"]]
    });
  
  if (!infor) throw new Error("Không Có Thông Tin Cá Nhân");

  return infor;
};


export const activeUser = async ( id ) => {
  await Information.update({status: 1},{where: {id: id}});
  return true;
}
export const unActiveUser = async ( id ) => {
  await Information.update({status: -1},{where: {id: id}});
  return true;
}

export const deleteUser = async (id) => {
 
    const info = await Information.findOne({ where: { id } });

    if (info) {
      
      await Comment.destroy({ where: { info_id: info.id } });

      await Assess.destroy({ where: { user_id: info.user_id }});

      const bookings = await Booking.findAll({ where: { user_id: info.user_id } });

   
      const bookingIds = bookings.map(b => b.id);
      if (bookingIds.length > 0) {
        await Payment.destroy({ where: { booking_id: bookingIds } });
      }

      await Booking.destroy({ where: { user_id: info.user_id } });
      
      await Information.destroy({ where: { id} });

      await User.destroy({ where: { id: info.user_id } });    
      
      
    }

   
    
    return true;
}