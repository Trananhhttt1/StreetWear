const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config.js");

const DonHang = sequelize.define("DonHang", {
    MaDH: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    NgayDat: { type: DataTypes.DATE },
    TrangThai: { type: DataTypes.STRING(50) },
    MaNV: { type: DataTypes.INTEGER },
    MaPTTT: { type: DataTypes.INTEGER },
    MaKH: { type: DataTypes.INTEGER },
    HoTenNguoiNhan: { type: DataTypes.STRING(100) },
    SoDTNguoiNhan: { type: DataTypes.STRING(15) },
    DiaChiNhanHang: { type: DataTypes.STRING(255) },
    TongTien: { type: DataTypes.DECIMAL(12, 2) }
}, {
    tableName: "Don_Hang",
    timestamps: true
});

module.exports = DonHang;
