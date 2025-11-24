import { DataTypes, Model } from "sequelize";
import sequelize from "../config/dbConnection.js"


export class Brand extends Model{
    static associate(models) {
        this.hasMany(models.Car, { foreignKey: "brand_id" });
        this.hasMany(models.CarModel, { foreignKey: "brand_id" });
    }

}

Brand.init(
    {
        id: {
            type: DataTypes.UUID,
            primaryKey: true,
            field: "id",
            defaultValue: DataTypes.UUIDV4,
        },
        title: {
            type: DataTypes.STRING(100),
            allowNull: false,
            field: "title",
        },
        thumbnail: {
            type: DataTypes.STRING,
            field: "thumbnail"
        },
    },
    {
        sequelize,
        tableName: "brands",
        modelName: "Brand",
        timestamps: true,
    }
)