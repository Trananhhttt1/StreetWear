const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config.js");
const SanPham = require("./SanPham");

const Anh = sequelize.define("Anh", {
  MaAnh: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  MaSP: { type: DataTypes.INTEGER },
  DuongDanHinhAnh: { type: DataTypes.STRING(255) }
}, {
  tableName: "Anh",
  timestamps: true
});

Anh.belongsTo(SanPham, { foreignKey: "MaSP" });

SanPham.hasMany(Anh, { foreignKey: "MaSP" });

module.exports = Anh;
