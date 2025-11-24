import { Model, DataTypes } from "sequelize";
import sequelize from "../config/dbConnection.js"

export class CarModel extends Model {
    static associate(models) {
        this.belongsTo(models.Brand, { foreignKey: "brand_id" });
        this.hasMany(models.Car, { foreignKey: "carmodel_id" });
    }
}

CarModel.init(
    {
        id: {
            type: DataTypes.UUID,
            primaryKey: true,
            field: "id",
            defaultValue: DataTypes.UUIDV4,
        },
        user_id: {
            type: DataTypes.UUID,
            allowNull: false,
            field: "user_id",
        },
        car_id: {
            type: DataTypes.UUID,
            field: "car_id",
            allowNull: false,
        },
        start_date: {
            type: DataTypes.DATE,
            allowNull: false,
            field: "start_date",
            defaultValue: DataTypes.NOW,
        },
        end_date: {
            type: DataTypes.DATE,
            allowNull: false,
            field: "end_date",
            defaultValue: DataTypes.NOW,
        },
        total_amount: {
            type: DataTypes.DECIMAL(10,2),
            field: "total_amount",


        },
        status: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: "status",
            defaultValue: 1,
        },
    },
    {
        sequelize,
        modelName: "CarModel",
        tableName: "CarModels",
        timestamps: true,
    }
)