import { Booking } from "../models/booking.model.js";
import { Payment } from "../models/payment.model.js";
import { Car } from "../models/car.model.js";
import { User } from "../models/user.model.js";
import sequelize from "../config/dbConnection.js";
import { Op } from "sequelize";

export const getDailyReport = async (fromDate, toDate) => {
  const where = fromDate && toDate
    ? {
        payment_date: {
          [Op.gte]: new Date(fromDate + " 00:00:00"),
          [Op.lt]: new Date(toDate + " 23:59:59"),
        },
      }
    : {};

  return await Payment.findAll({
    attributes: [
      [sequelize.fn("DATE", sequelize.col("payment_date")), "day"],
      [sequelize.fn("COUNT", sequelize.col("Payment.booking_id")), "bookingCount"],
      [sequelize.fn("SUM", sequelize.col("amount")), "totalRevenue"],
    ],
    include: [{ model: Booking, attributes: [] }],
    where,
    group: [sequelize.fn("DATE", sequelize.col("payment_date"))],
    order: [[sequelize.fn("DATE", sequelize.col("payment_date")), "ASC"]],
    raw: true,
  });
};

export const getMonthlyReport = async (year, month) => {
  const where = {};

  if (year) {
    where[Op.and] = [
      sequelize.where(sequelize.fn("YEAR", sequelize.col("payment_date")), year),
    ];
  }
  if (month) {
    where[Op.and]?.push(
      sequelize.where(sequelize.fn("MONTH", sequelize.col("payment_date")), month)
    );
  }

  return await Payment.findAll({
    attributes: [
      [sequelize.fn("MONTH", sequelize.col("payment_date")), "month"],
      [sequelize.fn("COUNT", sequelize.col("Payment.booking_id")), "bookingCount"],
      [sequelize.fn("SUM", sequelize.col("amount")), "totalRevenue"],
    ],
    include: [{ model: Booking, attributes: [] }],
    where,
    group: [sequelize.fn("MONTH", sequelize.col("payment_date"))],
    order: [[sequelize.fn("MONTH", sequelize.col("payment_date")), "ASC"]],
    raw: true,
  });
};

export const getYearlyReport = async (startYear) => {
  const where = startYear
    ? sequelize.where(sequelize.fn("YEAR", sequelize.col("payment_date")), {
        [Op.gte]: startYear,
      })
    : {};

  return await Payment.findAll({
    attributes: [
      [sequelize.fn("YEAR", sequelize.col("payment_date")), "year"],
      [sequelize.fn("COUNT", sequelize.col("Payment.booking_id")), "bookingCount"],
      [sequelize.fn("SUM", sequelize.col("amount")), "totalRevenue"],
    ],
    include: [{ model: Booking, attributes: [] }],
    where,
    group: [sequelize.fn("YEAR", sequelize.col("payment_date"))],
    order: [[sequelize.fn("YEAR", sequelize.col("payment_date")), "ASC"]],
    raw: true,
  });
};

export const countCarUser = async () => {
  const totalCar = await Car.count();
  if(totalCar <= 0 ) throw new Error("Không Có Xe ");

  const totalUser = await User.count();
  if(totalUser <= 0) throw new Error("Không Có Người Dùng");


  const today = new Date();

  
  const start = new Date(today);
  start.setHours(0, 0, 0, 0);

  
  const end = new Date(today);
  end.setHours(23, 59, 59, 999);

  const countPayment = await Payment.findOne({
      attributes: [
        [sequelize.fn("SUM", sequelize.col("amount")), "totalRevenue"],
      ],
      where: {
        payment_date: {
          [Op.gte]: start,
          [Op.lte]: end,
        },
      },
      raw: true,
    });
  const totalPayment = countPayment?.totalRevenue ?? 0;
  return {
    totalCar: totalCar,totalUser: totalUser, totalPayment: totalPayment,
  }
}