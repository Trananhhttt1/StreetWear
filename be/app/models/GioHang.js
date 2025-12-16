const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config.js");

const GioHang = sequelize.define("GioHang", {
    MaGH: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    MaKH: { type: DataTypes.INTEGER }
}, {
    tableName: "Gio_Hang",
    timestamps: true
});

module.exports = GioHang;
