import fs from "fs"
import path from "path"

import { Brand } from "../models/brand.model.js"


export const getBrands = async () => {
    const listBrand = await Brand.findAll();
    if(!listBrand.length){
        throw new Error("Chưa Có Hãng Xe");
    }
    return listBrand;
};

export const postBrand = async (data) => {
    const newBrand = await Brand.create(data);
    return newBrand;
};

export const putBrand = async (data,id) => {
    const brand = await Brand.findByPk(id);
    if(!brand){
        throw new Error(" Hãng Xe Không Tồn Tại");
    }

    if(data.thumbnail && brand.thumbnail) {
        const oldPath = path.join("uploads", "brand", brand.thumbnail);
        if(fs.existsSync(oldPath)) {
            fs.unlinkSync(oldPath);
        }
        brand.thumbnail = data.thumbnail; 
    }
    brand.title = data.title || brand.title;
    await brand.save();
    return brand;
}

export const deleteBrand = async (id) => {
    const brand = await Brand.findByPk(id);
    if(!brand) {
        throw new Error("Hãng Không Tồn Tại");
    }

    const filePath = path.join("uploads", "brand", brand.thumbnail);
    if(fs.existsSync(filePath)){
        fs.unlinkSync(filePath);
    }
    await Brand.destroy({where: {id}});
    return true;
}