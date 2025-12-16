const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config.js");

const DanhMuc = sequelize.define("DanhMuc", {
    MaDM: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    TenDM: {
        type: DataTypes.STRING(100),
        allowNull: true
    },
    DanhMucCha: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    SoLuotTimKiem: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
}, {
    tableName: "danh_muc",
    timestamps: true,
    createdAt: "createdAt",
    updatedAt: "updatedAt"
});

module.exports = DanhMuc;
