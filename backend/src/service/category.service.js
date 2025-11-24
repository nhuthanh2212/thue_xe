import { Category } from "../models/category.model.js";
import { cateValidation } from "../validation/category.validation.js";

export const getCategories = async () => {
    const listCate = await Category.findAll();
    if (!listCate.length) throw new Error("Không có dữ liệu Danh Mục nào.");
    return listCate;
};

export const postCate = async (data) => {
    await cateValidation(data);
    const newCate = await Category.create(data);
    return newCate;
    
};

export const putCate = async (data, id) => {
    
    await cateValidation(data,true,id);
    const [ updateRow ] = await Category.update(data, {where: {id:id}});
    if(updateRow === 0) {
        throw new Error("Không Tìm Thấy Danh Mục Hoặc Danh Mục Không Có Thay Đổi");

    }
    const updateCate = await Category.findByPk(id);
    return updateCate;
    
};

export const deleCate = async (id) => {
    const existing = await Category.findByPk(id);
    if (!existing) throw new Error("Danh Mục không tồn tại.");
    await Category.destroy({where: {id:id}});
    return true;
   
}