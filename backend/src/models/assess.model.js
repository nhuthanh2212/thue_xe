import { DataTypes, Model } from "sequelize"
import sequelize from "../config/dbConnection.js"
import { Car } from "./car.model.js";
import { User } from "./user.model.js";


export class Assess extends Model {
    static associate(models) {
        this.belongsTo(models.Car, { foreignKey: "car_id" });
        this.belongsTo(models.User, { foreignKey: "user_id" });
  }
}

Assess.init(
    {
        id: {
            type: DataTypes.UUID,
            primaryKey: true,
            field: "id",
            defaultValue: DataTypes.UUIDV4,
        },
        car_id: {
            type: DataTypes.UUID,
            allowNull: false,
            field: "car_id",
            references: {
                model: Car,
                key: "id",
            }
        },
        user_id: {
            type: DataTypes.UUID,
            allowNull: false,
            field: "user_id",
            references: {
                model: User,
                key: "id",
            }
        },
        star: {
            type: DataTypes.DECIMAL(10,2),
            allowNull: false,
            field: "star",
            defaultValue: 0,
        }
       
    },
    {
        sequelize,
        modelName: "Assess",
        tableName: "assess",
        timestamps: false,

    }
)