const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config.js");

const ChiTietKhuyenMai = sequelize.define("ChiTietKhuyenMai", {
    MaKM: { type: DataTypes.INTEGER, primaryKey: true },
    MaSP: { type: DataTypes.INTEGER, primaryKey: true }
}, {
    tableName: "Chi_Tiet_Khuyen_Mai",
    timestamps: true
});

module.exports = ChiTietKhuyenMai;
