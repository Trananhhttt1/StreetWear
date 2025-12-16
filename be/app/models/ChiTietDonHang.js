const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config.js");

const ChiTietDonHang = sequelize.define("ChiTietDonHang", {
    MaDH: { type: DataTypes.INTEGER, primaryKey: true },
    MaSSM: { type: DataTypes.INTEGER, primaryKey: true },
    SoLuongMua: { type: DataTypes.INTEGER },
    DonGiaMua: { type: DataTypes.DECIMAL(12, 2) }
}, {
    tableName: "Chi_Tiet_Don_Hang",
    timestamps: true
});

module.exports = ChiTietDonHang;
