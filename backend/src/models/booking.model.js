import { Model, DataTypes } from "sequelize";
import sequelize from "../config/dbConnection.js"

export class Booking extends Model {
    static associate(models) {
        this.belongsTo(models.User, { foreignKey: "user_id" });
        this.belongsTo(models.Car, { foreignKey: "car_id" });
    }
}

Booking.init(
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
           
        },
        end_date: {
            type: DataTypes.DATE,
            allowNull: false,
            field: "end_date",
            
        },
        total_amount: {
            type: DataTypes.DECIMAL(10,2),
            field: "total_amount",


        },
        address: {
            type: DataTypes.STRING,
            allowNull: false,
            field: "address",
        },
        
        giucho: {
            type:  DataTypes.DECIMAL(10,2),
            field: "giucho",
        },
        deposit: {
            type:  DataTypes.DECIMAL(10,2),
            field: "deposit",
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
        modelName: "Booking",
        tableName: "bookings",
        timestamps: true,
    }
)