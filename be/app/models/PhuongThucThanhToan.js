const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config.js");

const PhuongThucThanhToan = sequelize.define("PhuongThucThanhToan", {
    MaPTTT: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    TenPTTT: { type: DataTypes.STRING(100) }
}, {
    tableName: "Phuong_Thuc_Thanh_Toan",
    timestamps: true
});

module.exports = PhuongThucThanhToan;
