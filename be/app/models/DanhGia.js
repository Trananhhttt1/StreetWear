const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config.js");
const SanPham = require("./SanPham");

const DanhGia = sequelize.define("DanhGia", {
  MaSP: { type: DataTypes.INTEGER, primaryKey: true },
  MaKH: { type: DataTypes.INTEGER, primaryKey: true },
  SoSao: { type: DataTypes.INTEGER },
  NX_KichThuoc: { type: DataTypes.TEXT },
  NX_ChatLieu: { type: DataTypes.TEXT },
  BinhLuan: { type: DataTypes.TEXT }
}, {
  tableName: "Danh_Gia",
  timestamps: true
});

// Liên kết chuẩn Sequelize
DanhGia.belongsTo(SanPham, { foreignKey: "MaSP" });
SanPham.hasMany(DanhGia, { foreignKey: "MaSP" });

module.exports = DanhGia;
