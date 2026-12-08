import { Model, DataTypes } from "sequelize";
import sequelizeConnection from "../conf/sequelize.connection.ts";

const sequelize = sequelizeConnection.getSequelize();
interface IOffer extends Model {
    id: number,
    name: string,
    code: string,
    discountPercentage: number,
    isUsed: boolean,
    createdAt: Date,
    updatedAt: Date
}

const Offer = sequelize.define<IOffer>(
    "Offer",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        code: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        discountPercentage: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        isUsed: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false,
        },
    },
    { timestamps: true },
);

export default Offer;
