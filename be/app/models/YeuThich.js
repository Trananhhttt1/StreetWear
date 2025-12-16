const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config");

const YeuThich = sequelize.define("YeuThich", {
    MaYT: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    MaKH: { type: DataTypes.INTEGER, allowNull: false },
    MaSP: { type: DataTypes.INTEGER, allowNull: false }
}, {
    tableName: "yeu_thich",
    timestamps: true,
    createdAt: "createdAt",
    updatedAt: "updatedAt"
});

module.exports = YeuThich;
