import * as yup from "yup";

export const brandSchema = yup.object({
  title: yup.string().required("Tiêu đề không được bỏ trống"),
});
