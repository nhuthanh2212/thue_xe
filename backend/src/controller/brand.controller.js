
import * as brandService from "../service/brand.service.js";
import { brandSchema } from "../validation/brand.validate.js"
import { deleteUploadedFiles } from "../utils/filehelper.js";


export const getBrands = async (req, res) => {
    try {
        const listBrand = await brandService.getBrands();
        res.status(200).json(listBrand);
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

export const postBrand = async ( req, res ) => {
    try {
        await brandSchema.validate(req.body);

        if(!req.file) {
            throw new Error(" Chưa Có Hình Ảnh");
        }

        const data = {
            title: req.body.title,
            thumbnail: req.file.filename,
        };

        const newBrand = await brandService.postBrand(data);
        res.status(200).json({ success: true, message: "Thêm Hãng Xe Thành Công", data:newBrand});
    } catch (error) {
        if (req.files) deleteUploadedFiles(req.files, "cars");

        res.status(400).json({ success: false, message: error.message })
    }
}

export const putBrand = async ( req, res ) => {
    try {
        const { id } = req.params;
        const data = {
            title: req.body.title,
            thumbnail: req.file ? req.file.filename : null,
        };

        const brand = await brandService.putBrand(data,id);
        res.status(201).json({ success: true, message: "Cập Nhật Thành Công", data:brand})
    } catch (error) {
        if (req.files) deleteUploadedFiles(req.files, "cars");

        res.status(401).json({ success: false, message: error.message});
    }
}

export const deleteBrand = async ( req, res ) => {
    try {
        const { id } = req.params;
        await brandService.deleteBrand(id);
        res.status(200).json({ success: true, message: "Xóa Thành Công"});
    } catch (error) {
        res.status(400).json({ success: false, message: error.message});
    }
}