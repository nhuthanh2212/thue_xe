import { date } from "yup";
import * as carService from "../service/car.service.js"
import { deleteUploadedFiles } from "../utils/filehelper.js";

import { carSchema } from "../validation/car.validation.js"

export const getAllCars = async ( req, res ) => {
    try {
        const { _limit = 15, _page = 1 } = req.query;
        const { rows, count} = await carService.getAllCars(_limit,_page);
        res.status(200).json({ data: rows, total: count });
    } catch (error) {
        res.status(400).json({ message: error.message});
    }
}

export const getTopCar = async (req, res) => {
    try {
     
        const {_limit = 15, _page = 1} =  req.query;
               
        const { rows, count} = await carService.getTopCar(_limit,_page);
        res.status(200).json({data: rows, total: count});
    } catch (error) {
        res.status(400).json({ message: error.message});
    }
}

export const getCarById = async (req, res) => {
    try {
        const { slug } = req.params;
         const {_limit = 15, _page = 1} =  req.query;
        const car = await carService.getCarById({slug, _limit,_page });
       
        res.status(200).json(car);
    } catch (error) {
        res.status(404).json({ success: false, message: error.message });
    }
}

export const fetchAllCar = async ( req, res ) => {
    try {
        
        const cars = await carService.fetchAllCar();
        res.status(200).json({success: true, data: cars});
    } catch (error) {
        res.status(400).json({ message: error.message});
    }
}

export const postCar = async ( req, res ) => {
    try {
        const data = await carSchema.validate(req.body, { abortEarly: false});

        const thumbnail = req.files.thumbnail?.[0]?.filename;
        const images = req.files.images?.map( f => f.filename) || [];
        if(!thumbnail) {
            return res.status(400).json({ success: false, message: "Ảnh đại diện là bắt buộc" });
        }
        const car = await carService.postCar(data, thumbnail, images);
        res.status(201).json({ success: true, message: "Thêm Xe Thành Công", data: car});
    } catch (error) {
        if (req.files) deleteUploadedFiles(req.files, "cars");

        if(error.name === "ValidationError") {
            return res.status(400).json({ success: false, message: "Dữ Liệu Không Hợp Lệ", errors: error.errors})
        }
        res.status(500).json({ success: false, message: error.message})
    }
}

export const putCar = async ( req, res ) => {
    try {
        const { id } = req.params;
        const data = req.body;

        const thumbnail = req.files.thumbnail?.[0]?.filename;
        const images = req.files.images?.map( f => f.filename) || [];

        const car = await carService.putCar(data,thumbnail,images,id);

        res.status(201).json({ success: true, message: "Cập Nhật Thành Công", data: car});
    } catch (error) {
        if (req.files) deleteUploadedFiles(req.files, "cars");

        res.status(401).json({ success: false, message: error.message});
    }
}

export const deleteCar = async ( req, res ) => {
    try {
        const { id } = req.params;
        await carService.deleteCar(id);
        res.status(200).json({ success: true, message: "Xóa Thành Công"});
    } catch (error) {
        res.status(400).json({ success: false, message: error.message});
    }
}

export const searchCar = async ( req, res ) => {
    try {
       
        const { rows, count} = await carService.searchCar(req.query);
        
        res.status(200).json({ success: true, data: rows, total: count});
    } catch (error) {
        res.status(400).json({ message: error.message});
    }
}