import { DataTypes, Model } from "sequelize"
import sequelize from "../config/dbConnection.js"
import slugify from "slugify";
export class Menu extends Model {}

Menu.init(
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
        slug: {
            type: DataTypes.STRING,
            unique: true,
            allowNull: false,
            field: "slug",
        },
       
    },
    {
        sequelize,
        modelName: "Menu",
        tableName: "menu",
        timestamps: true,
        hooks: {
            beforeValidate: (menu) => {
                if (menu.title && !menu.slug) {
                    menu.slug = slugify(menu.title, {
                    lower: true,     // chữ thường
                    strict: true,    // bỏ ký tự đặc biệt
                    locale: "vi",    // hỗ trợ tiếng Việt
                    });
                }
            },
            beforeUpdate: (menu) => {
                if (menu.changed("title")) {
                menu.slug = slugify(menu.title, {
                    lower: true,
                    strict: true,
                    locale: 'vi',
                });
                }
            },
        },
    }
)