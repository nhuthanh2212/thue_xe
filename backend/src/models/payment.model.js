import { DataTypes, Model } from "sequelize"
import sequelize from "../config/dbConnection.js"

export class Payment extends Model {
    static associate(models) {
        this.belongsTo(models.Booking, { foreignKey: "booking_id" });
        
    }
}

Payment.init(
    {
        id: {
            type: DataTypes.UUID,
            primaryKey: true,
            defaultValue: DataTypes.UUIDV4,
        },
        booking_id: {
            type: DataTypes.UUID,
            field: "booking_id",
            unique: true,
            allowNull: false,
        },

        amount: {
            type: DataTypes.DECIMAL(10,2),
            allowNull: false,
            field: "amount",
        },

        method: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },

        payment_date: {
            type: DataTypes.DATE,
            field: "payment_date",
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
        
        status: {
            type: DataTypes.INTEGER,
            defaultValue: 1,
        },
    },
    {
        sequelize,
        modelName: "Payment",
        tableName: "payments",
        timestamps: false,
    }
)