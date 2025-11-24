import * as menuService from "../service/menu.service.js";

export const getMenu = async (req, res) => {
  try {
    const listMenu = await menuService.getMenu();
    res.status(200).json(listMenu);
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const postMenu = async (req, res) => {
  try {
    const newMenu = await menuService.postMenu(req.body);
    res.status(201).json({ success: true, message: "Tạo menu thành công!", data: newMenu });
  } catch (error) {
    res.status(error.statusCode || 500).json({ success: false, message: error.message });
  }
};

export const putMenu = async (req, res) => {
  try {
    const { id } = req.params;
    const updateMenu = await menuService.putMenu(req.body, id);
    res.status(200).json({ success: true, message: "Cập nhật menu thành công!", data: updateMenu });
  } catch (error) {
    res.status(error.statusCode || 500).json({ success: false, message: error.message });
  }
};

export const deleteMenu = async (req, res) => {
  try {
    const { id } = req.params;
    await menuService.deleteMenu(id);
    res.status(200).json({ success: true, message: "Xóa menu thành công!" });
  } catch (error) {
    res.status(error.statusCode || 500).json({ success: false, message: error.message });
  }
};
