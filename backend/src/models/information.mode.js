import { DataTypes, Model } from "sequelize";
import sequelize from "../config/dbConnection.js"

export class Information extends Model {
    static associate(models) {
     
        this.belongsTo(models.User, { foreignKey: "user_id" });
        this.hasMany(models.Comment, { foreignKey: "info_id" });
    }
} 

Information.init(
    {
        id: {
            type: DataTypes.UUID,
            primaryKey: true,
            defaultValue: DataTypes.UUIDV4,
        },
        fullname: {
            type: DataTypes.STRING(50),
            allowNull: false,
            field: "fullName",
        },
        
        
        phone: {
            type: DataTypes.STRING(11),
            allowNull: false,
            unique: true,
            field: "phone",
            validate: {
                is: {
                args: /^[0-9]{10,11}$/,
                msg: "Số điện thoại phải có 10-11 chữ số",
                },
            },

        },
        address: {
            type: DataTypes.STRING,
            allowNull: false,
            field: "address",
        },
        cccd: {
            type: DataTypes.STRING(20),
            allowNull: false,
            field: "cccd",
        },
        user_id: {
            type: DataTypes.UUID,
            allowNull: false,
            field: "user_id",
        },
        cccd_front: {
            type: DataTypes.STRING,
            allowNull: false,
            field: "cccd_front",
        },
        cccd_back: {
            type: DataTypes.STRING,
            allowNull: false,
            field: "cccd_back",
        },
        license_front: {
            type: DataTypes.STRING,
            allowNull: false,
            field: "license_front",
        },
        license_back: {
            type: DataTypes.STRING,
            allowNull: false,
            field: "license_back",
        },
        avatar: {
            type: DataTypes.STRING,
            
            field: "avatar",
        },
        status: {
            type: DataTypes.INTEGER,
            field: "status",
            defaultValue: 0,
        }
        
     
    },
    {
        sequelize,
        modelName: "Information",
        tableName: "informations",
        timestamps: false,
        
    }
)