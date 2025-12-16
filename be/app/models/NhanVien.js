const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config.js");

const NhanVien = sequelize.define("NhanVien", {
    MaNV: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    HoTen: { type: DataTypes.STRING(100) },
    SoDT: { type: DataTypes.STRING(15) },
    Email: { type: DataTypes.STRING(100) },
    MatKhau: { type: DataTypes.STRING(255) },
    DiaChi: { type: DataTypes.STRING(255) },
    SoCanCuocCD: { type: DataTypes.STRING(20) },
    Quyen: { type: DataTypes.STRING(50) },
    TrangThai: { type: DataTypes.BOOLEAN, defaultValue: true }
}, {
    tableName: "Nhan_Vien",
    timestamps: true
});

module.exports = NhanVien;
