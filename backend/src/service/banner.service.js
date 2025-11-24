import fs from "fs"
import path from "path"
import { Banner } from "../models/banner.model.js"

export const getBanners = async () => {
    const listBanner = await Banner.findAll();
    if(listBanner.length === 0) {
        throw new Error("Chưa Có Banner");
    }
    return listBanner;
};

export const postBanner = async (data) => {
    const newBanner = await Banner.create(data);
    return newBanner;
}

export const putBanner = async (data, id) => {

    const banner = await Banner.findByPk(id);
    if(!banner){
        throw new Error("Không Tìm Thấy Banner");
    }
    if(data.thumbnail && banner.thumbnail){
        const oldPath = path.join("uploads","banner", banner.thumbnail);
        if(fs.existsSync(oldPath)) {
            fs.unlinkSync(oldPath);
        }
        banner.thumbnail = data.thumbnail;
    }   
    banner.title = data.title || banner.title;
    await banner.save();
   
    return banner;
}

export const deleteBanner = async (id) => {
    const banner = await Banner.findByPk(id);
    if(!banner) {
        throw new Error("Banner Không Tồn Tại");
    }

    const filePath = path.join("uploads", "banner", banner.thumbnail)
    if(fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
    }
    await Banner.destroy({where: {id}});
    return true;
}