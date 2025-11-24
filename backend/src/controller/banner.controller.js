import * as bannerService from "../service/banner.service.js";
import { deleteUploadedFiles } from "../utils/filehelper.js";
import { bannerSchema } from "../validation/banner.validation.js";

export const getBanners = async (req, res) => {
    try {
        const listBanner = await bannerService.getBanners();
        res.status(200).json(listBanner);
    } catch (error) {
        res.status(404).json({ success: false, message: error.message});
    }
}

export const postBanner = async (req, res) => {
    try {
        await bannerSchema.validate(req.body);
        if(!req.file) throw new Error("Chưa Có Ảnh");

        const data = {
            title: req.body.title,
            thumbnail: req.file.filename,
        };

        const newBanner = await bannerService.postBanner(data);
        res.status(200).json({ success: true, message: "Thêm Banner Thành Công", data:newBanner});
    } catch (error) {
        if (req.files) deleteUploadedFiles(req.files, "cars");

        res.status(400).json({ success: false, message: error.message})
    }
}

export const putBanner = async ( req, res) => {
    try {
        const { id } = req.params;
        const data = {
            title: req.body.title,
            thumbnail: req.file ? req.file.filename : null,
        };
        const banner = await bannerService.putBanner(data, id);
        res.status(201).json({ success: true, message: "Cập Nhật Banner Thành Công", data:banner});
    } catch (error) {
        if (req.files) deleteUploadedFiles(req.files, "cars");

        res.status(400).json({ success: false, message: error.message});
    }
}

export const deleteBanner = async ( req, res ) => {
    try {
        const { id } = req.params;
         await bannerService.deleteBanner(id);
        res.status(200).json({ success: true, message: "Xóa Banner Thành Công"});
    } catch (error) {
        res.status(400).json({ success: false, message: error.message});
    }
}