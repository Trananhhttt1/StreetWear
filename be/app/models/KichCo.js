const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config.js");
const SanPhamSizeMau = require("./SanPhamSizeMau");

const KichCo = sequelize.define("KichCo", {
  MaKichCo: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  TenKichCo: { type: DataTypes.STRING(50) },
  MoTa: { type: DataTypes.STRING(255) }
}, {
  tableName: "Kich_Co",
  timestamps: true
});

// Quan hệ 1-n: một kích cỡ có thể xuất hiện ở nhiều biến thể sản phẩm
KichCo.hasMany(SanPhamSizeMau, { foreignKey: "MaKichCo" });
SanPhamSizeMau.belongsTo(KichCo, { foreignKey: "MaKichCo" });

module.exports = KichCo;
