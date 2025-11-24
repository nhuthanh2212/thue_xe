import { DataTypes, Model } from "sequelize";
import sequelize from "../config/dbConnection.js"

export class User extends Model {
    static associate(models) {
     
        this.hasMany(models.Booking, { foreignKey: "user_id" });
        this.hasOne(models.Information, { foreignKey: "user_id" });
       
        this.hasMany(models.Assess, { foreignKey: "user_id" });
    }
} 

User.init(
    {
        id: {
            type: DataTypes.UUID,
            primaryKey: true,
            defaultValue: DataTypes.UUIDV4,
        },
        
    
        email: {
            type: DataTypes.STRING(100),
            allowNull: false,
            unique: true,
            validate: {
                isEmail: { msg: "Email không hợp lệ" },
            },
            field: "email",
        },
        
      
        role: {
            type: DataTypes.STRING(10),
            field: "role",
            defaultValue: "username",
        },
        hash_pwd: {
            type: DataTypes.STRING,
            field: "hash_pwd",
        },
        email_verified: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
        },

        verify_token: {
            type: DataTypes.TEXT,
            allowNull: true,
        },

        resetCode: {
            type: DataTypes.STRING(10),
            allowNull: true,
        },
        
        resetCodeExpires: {
            type: DataTypes.DATE,
            allowNull: true,
        },
    },
    {
        sequelize,
        modelName: "User",
        tableName: "users",
        timestamps: true,
        
    }
)