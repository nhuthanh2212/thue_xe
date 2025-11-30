
import { Op } from "sequelize";
import fs from "fs"
import path from "path"
import models from "../models/relative.model.js";
import dayjs from "dayjs";
import { Assess } from "../models/assess.model.js";

import { fn, col } from "sequelize";
import { Comment } from "../models/comment.model.js";

import { Information } from "../models/information.mode.js";


const { Car, CarImage, Category, Brand, Booking } = models;

export const getAllCars = async (_limit = 15, _page = 1) => {
    const limit = Number(_limit);
    const page = Number(_page);
    const offset = limit * (page - 1 );
    const { rows, count } = await Car.findAndCountAll({
        limit,
        offset,
        order: [["createdAt","DESC"]],
    });

    const  cars = rows.map(car => ({
        ...car.toJSON(),
        thumbnail: `/uploads/cars/${car.thumbnail}`,
    }));

    return { rows: cars, count};
}

export const getTopCar = async (_limit = 15, _page = 1) => {
    const limit = Number(_limit);
    const page = Number(_page);
    const offset = limit * (page - 1 );
    const { rows, count }  = await Car.findAndCountAll({
        limit,
        offset,
        
        order: [["bookingCount","DESC"]],
    });
    const topCar = rows.map(car => ({
        ...car.toJSON(),
        thumbnail: `/uploads/cars/${car.thumbnail}`,
    }));
   
    return { rows: topCar, count };
}

export const getCarById = async ({ slug, _limit = 5, _page = 1 }) => {
    const limit = Number(_limit);
    const page = Number(_page);
    const offset = limit * (page - 1 );


    const car = await Car.findOne({
        where: { slug },
        include: [
            { model: Category, attributes: ["id", "title"] },
            { model: Brand, attributes: ["id", "title"] },
            { model: CarImage, attributes: ["id", "thumbnail"] },
            {
                model: Booking,
                required: false,
                attributes: ["id", "start_date", "end_date"] 
            }
        ],
    });

    if (!car) throw new Error("Chi Tiet Xe Khong Ton Tai");

    //lay danh gia sao
    const ratingStats = await Assess.findOne({
        where: { car_id: car.id },
        attributes: [
            [fn("COUNT", col("id")), "count"],
            [fn("AVG", col("star")), "average"]
        ],
        raw: true
    });


    const average = parseFloat(ratingStats.average || 0);


    const averageRounded = Math.ceil(average * 2) / 2;

   const { rows, count } = await Comment.findAndCountAll({
        where: { car_id: car.id },
        include: {
            model: Information,
            attributes: ["fullName"]
        },
        attributes: ["content"],
        order: [["createdAt", "DESC"]],
        limit,
        offset,
    });
    
    
   

    const carData = car.toJSON();

    // Lấy toàn bộ xe liên quan (cùng cate + brand, khác chính nó)
    const relatedCars = await Car.findAll({
        where: {
            id: { [Op.ne]: car.id },
            cate_id: car.cate_id,
            brand_id: car.brand_id
        },
        attributes: [
            "id", "carName", "socho", "price", "thumbnail",
            "nhienLieu", "cate_id", "brand_id",
            "carmodel_id", "slug"
        ],
    });

    // Thêm prefix thumbnail
    const relatedCarsWithThumb = relatedCars.map(x => ({
        ...x.toJSON(),
        thumbnail: `/uploads/cars/${x.thumbnail}`,
    }));

    return {
        ...carData,
        thumbnail: `/uploads/cars/${carData.thumbnail}`,
        
        relatedCars: relatedCarsWithThumb,
        star: {
            rating: averageRounded,
            soluot: ratingStats.count,
        },
        comment: rows,
        total: count,
    };
};


export const fetchAllCar = async () => {
    
    const rows= await Car.findAll({
        include: [
            { model: Category, attributes: ["id", "title"] },
            { model: Brand, attributes: ["id", "title"] },
            { model: CarImage, attributes: ["id", "thumbnail"] },
            
        ],
        order: [["createdAt","DESC"]],
    });

    const  cars = rows.map(car => ({
        ...car.toJSON(),
        thumbnail: `/uploads/cars/${car.thumbnail}`,
    }));

    return cars;
}

export const postCar = async (data, thumbnail, images) => {
    const { cate_id, brand_id } = data;
    const category = await Category.findByPk(cate_id);
    const brand = await Brand.findByPk(brand_id);
    if(!category) throw new Error("Danh Mục Không Tồn Tại");
    if(!brand) throw new Error("Hãng Xe Không Tồn Tại");

    const car = await Car.create({ ...data, thumbnail, });
    if(images.length > 0 ) {
        const carImage = images.map( img => ({ car_id: car.id, thumbnail:img}));
        await CarImage.bulkCreate(carImage);
    }
    return car;
}

export const putCar = async ( data, thumbnail, images, id ) => {
    const car = await Car.findByPk(id, { include: [CarImage] });
    if(!car) throw new Error("Xe Không Tồn Tại");

    if(thumbnail) {
        const oldThumbnailPath = path.join("uploads","cars", car.thumbnail);
        if(fs.existsSync(oldThumbnailPath)){
            fs.unlinkSync(oldThumbnailPath);
        }
        car.thumbnail = thumbnail;
    }

    Object.assign(car, data);

    await car.save();

    if(images.length > 0) {
        const carImage = images.map( img => ({ car_id: car.id, thumbnail: img}));
        await CarImage.bulkCreate(carImage);
    }
    return car;
}

export const deleteCar = async (id) => {
  const car = await Car.findByPk(id, { include: [CarImage] });
  if (!car) {
    throw new Error("Xe Không Tồn Tại");
  }


  const thumbnailPath = path.join("uploads", "cars", car.thumbnail);
  if (fs.existsSync(thumbnailPath)) {
    fs.unlinkSync(thumbnailPath);
  }


  if (Array.isArray(car.CarImages)) {
    for (const img of car.CarImages) {
      const imgPath = path.join("uploads", "cars", img.thumbnail);
      if (fs.existsSync(imgPath)) {
        fs.unlinkSync(imgPath);
      }
    }
  }

  await Car.destroy({ where: { id } });
  return true;
};

export const searchCar = async ({
    categories,
    brand,
    models,
    gear,
    fuel,
    sort,
    _limit = 12,
    _page = 1,
    pickup,
    returnDate,
}) => {
    const limit = Number(_limit);
    const page = Number(_page);
    const offset = limit * (page - 1);

    const where = {};

    if (categories && !Array.isArray(categories)) categories = [categories];
    
    if (models && !Array.isArray(models)) models = [models];
    if (gear && !Array.isArray(gear)) gear = [gear];
    if (fuel && !Array.isArray(fuel)) fuel = [fuel];

    if (categories?.length) categories = categories.map(String);
    
    if (models?.length) models = models.map(String);
    if (gear?.length) gear = gear.map(Number);
    if (fuel?.length) fuel = fuel.map(Number);

    if (categories?.length) where.cate_id = { [Op.in]: categories };
    if (brand) where.brand_id = brand;
    if (models?.length) where.carcarmodel_id = { [Op.in]: models };
    if (gear?.length) where.loaiXe = { [Op.in]: gear };
    if (fuel?.length) where.nhienLieu = { [Op.in]: fuel };

    const order =
        sort === "asc" ? [["price", "ASC"]] :
        sort === "desc" ? [["price", "DESC"]] :
        undefined;

    // Chuyển ngày nhận và trả sang Date object
    const start = dayjs(pickup).toDate();
    const end = dayjs(returnDate).toDate();

    if (!start || !end || isNaN(start.getTime()) || isNaN(end.getTime())) {
        throw new Error("Ngày nhận hoặc trả không hợp lệ");
    }

    // Lấy tất cả xe thỏa điều kiện filter
    const allCars = await Car.findAll({
        where,
        include: [
            {
                model: Booking,
                required: false,
                where: {
                    status: 1,
                    [Op.and]: [
                        { start_date: { [Op.lte]: end } },
                        { end_date: { [Op.gte]: start } },
                    ],
                },
            },
        ],
        order,
    });

    //loc xe khong trung
    const availableCars = allCars.filter(car => car.Bookings.length === 0);

    
    const paginatedCars = availableCars.slice(offset, offset + limit);

    const cars = paginatedCars.map(car => ({
        ...car.toJSON(),
        thumbnail: `/uploads/cars/${car.thumbnail}`,
    }));

    return { 
        success: true, 
        rows: cars, 
        count: availableCars.length 
    };
};


