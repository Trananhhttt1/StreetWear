const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config.js");

const SanPhamSizeMau = sequelize.define("SanPhamSizeMau", {
    MaSSM: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    MaSP: { type: DataTypes.INTEGER },
    MaKichCo: { type: DataTypes.INTEGER },
    MaMau: { type: DataTypes.INTEGER },
    HinhAnh: { type: DataTypes.TEXT },
    SoLuongCon: { type: DataTypes.INTEGER, defaultValue: 0 }
}, {
    tableName: "San_Pham_Size_Mau",
    timestamps: true
});

module.exports = SanPhamSizeMau;
