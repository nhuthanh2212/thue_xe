import { DataTypes, Model } from "sequelize";
import sequelize from "../config/dbConnection.js";
import { Category } from "./category.model.js";
import { Brand } from "./brand.model.js"
import { CarModel } from "./carModel.model.js";

export class Car extends Model {
    static associate(models) {
        this.belongsTo(models.Category, { foreignKey: "cate_id" });
        this.belongsTo(models.Brand, { foreignKey: "brand_id" });
        this.belongsTo(models.CarModel, { foreignKey: "carmodel_id" });
        this.hasMany(models.CarImage, { foreignKey: "car_id" });
        this.hasMany(models.Booking, { foreignKey: "car_id" });
        this.hasMany(models.Comment, { foreignKey: "car_id" });
        this.hasMany(models.Assess, { foreignKey: "car_id" });
    }
}

Car.init(
    {
        id: {
            type: DataTypes.UUID,
            primaryKey: true,
            defaultValue: DataTypes.UUIDV4,
        },
        carName: {
            type: DataTypes.STRING(100),
            allowNull: false,
            field: "carName",
        },
        slug: {
            type: DataTypes.STRING(100),
            allowNull: false,
            unique: true,
            field: "slug",
        },

        content: {
            type: DataTypes.TEXT,
            allowNull: false,
            field: "content",
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: false,
            field: "description",
        },
        price: {
            type: DataTypes.DECIMAL(10,2),
            field: "price",
        },
        socho: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: "so_cho",
        },
        thumbnail: {
            type: DataTypes.STRING,
            allowNull: false,
            field: "thumbnail",
        },
        loaiXe: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: "loai_xe",
            defaultValue: 1,
        },
        nhienLieu: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: "nhien_lieu",
            defaultValue: 1,
        },
        cate_id: {
            type: DataTypes.UUID,
            allowNull: false,
            field: "cate_id",
            references: {
                model: Category,
                key: "id",
            }
        },
        brand_id: {
            type: DataTypes.UUID,
            allowNull: false,
            field: "brand_id",
            references: {
                model: Brand,
                key: "id",
            }
        },
        carmodel_id: {
            type: DataTypes.UUID,
            allowNull: false,
            field: "carmodel_id",
            references: {
                model: CarModel,
                key: "id",
            }
        },
        bookingCount: {
            type: DataTypes.INTEGER,
            field: "bookingCount",
            defaultValue: 0,
            allowNull: false,
        },

        status: {
            type: DataTypes.INTEGER,
            field: "status",
            defaultValue: 0,
        },

    },
    {
        sequelize,
        modelName: "Car",
        tableName: "cars",
        timestamps: true,
    }
)