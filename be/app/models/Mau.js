const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config.js");
const SanPhamSizeMau = require("./SanPhamSizeMau");

const Mau = sequelize.define("Mau", {
  MaMau: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  TenMau: { type: DataTypes.STRING(50) },
  HinhAnh: { type: DataTypes.STRING(255) }
}, {
  tableName: "Mau",
  timestamps: true
});

// Quan hệ 1-n: Một màu có thể xuất hiện ở nhiều biến thể sản phẩm
Mau.hasMany(SanPhamSizeMau, { foreignKey: "MaMau" });
SanPhamSizeMau.belongsTo(Mau, { foreignKey: "MaMau" });

module.exports = Mau;
