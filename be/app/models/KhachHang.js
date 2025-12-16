const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config.js");

const KhachHang = sequelize.define("KhachHang", {
    MaKH: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    SoDienThoai: { type: DataTypes.STRING(15) },
    Ho: { type: DataTypes.STRING(50) },
    Ten: { type: DataTypes.STRING(50) },
    GioiTinh: { type: DataTypes.STRING(10) },
    Email: { type: DataTypes.STRING(100) },
    MatKhau: { type: DataTypes.STRING(255) },
    TrangThai: { type: DataTypes.BOOLEAN, defaultValue: true }
}, {
    tableName: "Khach_Hang",
    timestamps: true
});

module.exports = KhachHang;
