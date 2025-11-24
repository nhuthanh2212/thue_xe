import * as cateService from "../service/category.service.js"

export const getCategories = async (req, res) => {
    try {
        const listCate = await cateService.getCategories();
        res.status(200).json(listCate);
    } catch (error) {
        res.status(400).json({ success: false, message: error.message});
    }
};

export const postCate = async ( req, res) => {
    try {
        const newCate = await cateService.postCate(req.body);
        res.status(201).json({ success: true, message: "Thêm Danh Mục Thành Công", data: newCate});
    } catch (error) {
        res.status(error.statuscode || 500).json({ success: false, message: error.message});

    }
};

export const putCate = async ( req, res) => {
    try {
        const { id } = req.params;
        const updateCate = await cateService.putCate(req.body, id);
        res.status(200).json({ success: true, message: "Cập Nhật Danh Mục Thành Công", data: updateCate});
    } catch (error) {
        res.status(error.statuscode || 500).json({success: false, message: error.message});
    }
};


export const deleCate = async ( req, res) => {
    try {
        const { id } = req.params;
        await cateService.deleCate(id);
        res.status(200).json({ success: true, message: "Xóa Danh Mục Thành Công"});
    } catch (error) {
        res.status(error.statuscode || 500).json({ success: false, message: error.message});
    }
};