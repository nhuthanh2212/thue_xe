
import * as yup from "yup";

export const carSchema = yup.object({
  title: yup
    .string()
    .required("Tên xe không được để trống")
    .max(100, "Tên xe tối đa 100 ký tự"),

  content: yup
    .string()
    .required("Nội dung mô tả không được để trống"),

  description: yup
    .string()
    .required("Mô tả ngắn không được để trống"),

  price: yup
    .number()
    .typeError("Giá phải là số")
    .positive("Giá phải lớn hơn 0")
    .required("Giá không được để trống"),

  socho: yup
    .number()
    .integer("Số chỗ phải là số nguyên")
    .min(2, "Số chỗ tối thiểu là 2")
    .max(50, "Số chỗ tối đa là 50")
    .required("Số chỗ không được để trống"),

  type_car: yup
    .string()
    .required("Loại xe không được để trống"),

  cate_id: yup
    .string()
    .uuid("cate_id phải là UUID hợp lệ")
    .required("Danh mục là bắt buộc"),

  brand_id: yup
    .string()
    .uuid("brand_id phải là UUID hợp lệ")
    .required("Thương hiệu là bắt buộc"),

  status: yup
    .number()
    .oneOf([0, 1,2], "Trạng thái chỉ nhận 0 hoặc 1 va 2")
    .default(0),
});
