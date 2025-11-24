import { DataTypes, Model } from "sequelize"
import sequelize from "../config/dbConnection.js"
import { Car } from "./car.model.js";
import { User } from "./user.model.js";
import { Information } from "./information.mode.js";


export class Comment extends Model {
    static associate(models) {
        this.belongsTo(models.Car, { foreignKey: "car_id" });
        this.belongsTo(models.Information, { foreignKey: "info_id" });
  }
}

Comment.init(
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
        info_id: {
            type: DataTypes.UUID,
            allowNull: false,
            field: "info_id",
            references: {
                model: Information,
                key: "id",
            }
        },
        content: {
            type: DataTypes.TEXT,
            field: "content",
        }
       
    },
    {
        sequelize,
        modelName: "Comment",
        tableName: "comments",
        timestamps: true,

    }
)