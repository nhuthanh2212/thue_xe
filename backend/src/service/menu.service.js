import { Menu } from "../models/menu.model.js";
import { menuValidation } from "../validation/menu.validation.js";

export const getMenu = async () => {
  const listMenu = await Menu.findAll();
  if (!listMenu.length) throw new Error("Không có dữ liệu menu nào.");
  return listMenu;
};

export const postMenu = async (data) => {
  await menuValidation(data);
  const newMenu = await Menu.create(data);
  return newMenu;
};

export const putMenu = async (data, id) => {
  await menuValidation(data, true, id); 

  const [updatedRows] = await Menu.update(data, { where: { id } });
  if (updatedRows === 0) throw new Error("Không tìm thấy menu hoặc không có thay đổi nào.");

  const updatedMenu = await Menu.findByPk(id);
  return updatedMenu;
};

export const deleteMenu = async (id) => {
  const existing = await Menu.findByPk(id);
  if (!existing) throw new Error("Menu không tồn tại.");

  await Menu.destroy({ where: { id } });
  return true;
};
