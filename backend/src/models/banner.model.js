import { DataTypes, Model } from "sequelize";

import sequelize from "../config/dbConnection.js";

export class Banner extends Model {}

Banner.init( 
    {
        id: {
            type: DataTypes.UUID,
            primaryKey: true,
            field: "id",
            defaultValue: DataTypes.UUIDV4,
        },
        title: {
            type: DataTypes.STRING(100),
            field: "title",
            allowNull: false,
        },
        thumbnail: {
            type: DataTypes.STRING,
            field: "thumbnail",
        },
       
    },
    {
        sequelize,
        modelName: "Banner",
        tableName: "banners",
        timestamps: true,
    }
)