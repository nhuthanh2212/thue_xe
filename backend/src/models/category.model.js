import { DataTypes, Model } from "sequelize"
import sequelize from "../config/dbConnection.js"

export class Category extends Model {
    static associate(models) {
        this.hasMany(models.Car, { foreignKey: "cate_id" });
  }
}

Category.init(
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
            unique: true,
        },
       
       
    },
    {
        sequelize,
        modelName: "Category",
        tableName: "categories",
        timestamps: true,

    }
)