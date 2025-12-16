const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config.js");

const SanPham = sequelize.define("SanPham", {
  MaSP: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  MaDM: { type: DataTypes.INTEGER },
  TenSP: { type: DataTypes.STRING(150) },
  Mau: { type: DataTypes.STRING(50) },
  MoTa: { type: DataTypes.TEXT },
  ChatLieu: { type: DataTypes.STRING(100) },
  GiaGoc: { type: DataTypes.DECIMAL(12, 2) }
}, {
  tableName: "San_Pham",
  timestamps: true
});

module.exports = SanPham;
