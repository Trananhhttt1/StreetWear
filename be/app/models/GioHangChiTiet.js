const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config.js");

const GioHangChiTiet = sequelize.define("GioHangChiTiet", {
    MaGH: { type: DataTypes.INTEGER, primaryKey: true },
    MaSSM: { type: DataTypes.INTEGER, primaryKey: true },
    SoLuongChonMua: { type: DataTypes.INTEGER },
    DonGiaMua: { type: DataTypes.DECIMAL(12, 2) }
}, {
    tableName: "Gio_Hang_Chi_Tiet",
    timestamps: true
});

module.exports = GioHangChiTiet;
