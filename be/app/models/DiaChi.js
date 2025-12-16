const { DataTypes } = require("sequelize");
const sequelize = require("../config/db.config.js");
const KhachHang = require("./KhachHang");

const DiaChi = sequelize.define("DiaChi", {
    MaDC: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    MaKH: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: "Khach_Hang",
            key: "MaKH"
        }
    },

    TinhThanh: {
        type: DataTypes.STRING(255),
        allowNull: false
    },

    QuanHuyen: {
        type: DataTypes.STRING(255),
        allowNull: false
    },

    PhuongXa: {
        type: DataTypes.STRING(255),
        allowNull: false
    },

    DiaChi: {
        type: DataTypes.STRING(500),
        allowNull: true
    },

    MacDinh: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
}, {
    tableName: "Dia_Chi",
    timestamps: true
});

// Quan hệ
KhachHang.hasMany(DiaChi, { foreignKey: "MaKH" });
DiaChi.belongsTo(KhachHang, { foreignKey: "MaKH" });

module.exports = DiaChi;
