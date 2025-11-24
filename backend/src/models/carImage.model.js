import { DataTypes, Model } from "sequelize";
import sequelize from "../config/dbConnection.js";
import { Car } from "./car.model.js";

export class CarImage extends Model {
    static associate(models) {
        this.belongsTo(models.Car, { foreignKey: "car_id" });
    }
}

CarImage.init(
    {
        id: {
            type: DataTypes.UUID,
            primaryKey: true,
            defaultValue: DataTypes.UUIDV4,
        },
        car_id: {
            type: DataTypes.UUID,
            field: "car_id",
            references: {
                model: Car,
                key: "id",
            },
        },
        thumbnail: {
            type: DataTypes.STRING,
            allowNull: false,
            field: "thumbnail",
        },
    },
    {
        sequelize,
        modelName: "CarImage",
        tableName: "carimages",
        timestamps: true,
    }
)