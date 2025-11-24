import { Menu } from "../models/menu.model.js";
import slugify from "slugify";
import { Op } from "sequelize";

export const menuValidation = async (data, isUpdate = false, id = null) => {
  const errors = [];


  if (!data.title || data.title.trim() === "") {
    errors.push("Tên không được để trống");
  } else if (data.title.length < 3) {
    errors.push("Tên không được dưới 3 ký tự");
  }


  if (!data.slug && data.title) {
    data.slug = slugify(data.title, { lower: true, strict: true, locale: "vi" });
  }

  // Kiểm tra trùng slug, loại trừ chính bản ghi khi update
  const whereCondition = isUpdate
    ? { slug: data.slug, id: { [Op.ne]: id } }
    : { slug: data.slug };

  const existing = await Menu.findOne({ where: whereCondition });
  if (existing) {
    errors.push("Tên menu đã tồn tại");
  }


  if (errors.length > 0) {
    const error = new Error(errors.join(", "));
    error.statusCode = 400;
    throw error;
  }
};
