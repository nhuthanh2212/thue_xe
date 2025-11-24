import {Category} from "../models/category.model.js"
import slugify from "slugify";
import { Op } from "sequelize";

export const cateValidation = async (data, isUpdate = false, id = null) => {
    const errors = [];
    if(!data.title || data.title.trim() === ""){
        errors.push("Tên Không ĐƯợc Để Trống");
    }
    else if(data.title.length <= 3) {
        errors.push("Tên Không Được Dưới 3 Ký Tự");
    }

    if (!data.slug && data.title) {
        data.slug = slugify(data.title, { lower: true, strict: true, locale: "vi" });
      }
    
      // Kiểm tra trùng slug, loại trừ chính bản ghi khi update
      const whereCondition = isUpdate
        ? { slug: data.slug, id: { [Op.ne]: id } }
        : { slug: data.slug };
    
      const existing = await Category.findOne({ where: whereCondition });
      if (existing) {
        errors.push("Tên Danh Mục đã tồn tại");
      }

    if(errors.length > 0) {
        const error = new Error(errors.join(","));
        error.statuscode = 400;
        throw error;
    }
}