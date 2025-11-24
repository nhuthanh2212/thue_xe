// src/models/index.js
import sequelize from "../config/dbConnection.js";
import { User } from "./user.model.js";
import { Category } from "./category.model.js";
import { Brand } from "./brand.model.js";
import { Car } from "./car.model.js";
import { CarImage } from "./carImage.model.js";
import { Booking } from "./booking.model.js";
import { Information } from "./information.mode.js";
import { CarModel } from "./carModel.model.js";
import { Comment } from "./comment.model.js";
import { Assess } from "./assess.model.js";
import { Payment } from "./payment.model.js";

// Gom tất cả model vào 1 object
const models = { Comment, Assess, User, Category, Brand, Car, CarImage, Booking, Information, CarModel, Payment };

// Gọi hàm associate của từng model (nếu có)
Object.values(models).forEach((model) => {
  if (typeof model.associate === "function") {
    model.associate(models);
  }
});

export { sequelize };
export default models;
