const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config.js");

const KhuyenMai = sequelize.define("KhuyenMai", {
    MaKM: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    TenChuongTrinh: { type: DataTypes.STRING(150) },
    PhanTramKM: { type: DataTypes.INTEGER },
    GiaKM: { type: DataTypes.DECIMAL(12, 2) },
    NgayBatDau: { type: DataTypes.DATEONLY },
    NgayKetThuc: { type: DataTypes.DATEONLY },
}, {
    tableName: "Khuyen_Mai",
    timestamps: true
});

module.exports = KhuyenMai;
