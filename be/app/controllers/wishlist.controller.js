const { Op } = require("sequelize");
const YeuThich = require("../models/YeuThich.js");
const SanPham = require("../models/SanPham.js");
const Anh = require("../models/Anh.js");
const KhachHang = require("../models/KhachHang.js");
const KhuyenMai = require("../models/KhuyenMai");
const ChiTietKhuyenMai = require("../models/ChiTietKhuyenMai");


// liên kết sản phẩm
SanPham.hasMany(Anh, { foreignKey: "MaSP" });
Anh.belongsTo(SanPham, { foreignKey: "MaSP" });

// Quan hệ khách hàng – yêu thích
KhachHang.hasMany(YeuThich, { foreignKey: "MaKH" });
YeuThich.belongsTo(KhachHang, { foreignKey: "MaKH" });

// Quan hệ sản phẩm – yêu thích
SanPham.hasMany(YeuThich, { foreignKey: "MaSP" });
YeuThich.belongsTo(SanPham, { foreignKey: "MaSP" });

// Quan hệ sản phẩm – khuyến mãi
KhuyenMai.hasMany(ChiTietKhuyenMai, { foreignKey: 'MaKM' });
ChiTietKhuyenMai.belongsTo(KhuyenMai, { foreignKey: 'MaKM' });

class wishlistController {

    // [GET] /wishlist/list
    async list(req, res) {
        const today = new Date();
        try {
            const MaKH = req.user.MaKH;

            const items = await YeuThich.findAll({
                where: { MaKH },
                include: [
                    {
                        model: SanPham,
                        include: [
                            { model: Anh },
                            {
                                model: ChiTietKhuyenMai,
                                include: [
                                    {
                                        model: KhuyenMai,
                                        required: false, 
                                        where: {
                                            NgayBatDau: { [Op.lte]: today },
                                            NgayKetThuc: { [Op.gte]: today },
                                        },
                                    },
                                ],
                            },
                        ]
                    }
                ]
            });

            return res.status(200).json({ items });
        } catch (error) {
            console.error("Lỗi lấy danh sách yêu thích:", error);
            return res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [POST] /wishlist/add
    async add(req, res) {
        try {
            const MaKH = req.user.MaKH;
            const { MaSP } = req.body;

            if (!MaSP)
                return res.status(400).json({ message: "Thiếu mã sản phẩm" });

            // kiểm tra sản phẩm tồn tại không
            const existSP = await SanPham.findByPk(MaSP);
            if (!existSP)
                return res.status(404).json({ message: "Không tìm thấy sản phẩm" });

            // kiểm tra đã tồn tại trong yêu thích chưa
            const exist = await YeuThich.findOne({ where: { MaKH, MaSP } });
            if (exist)
                return res.status(400).json({ message: "Sản phẩm đã có trong yêu thích" });

            await YeuThich.create({ MaKH, MaSP });

            return res.status(200).json({ message: "Đã thêm vào yêu thích" });
        } catch (error) {
            console.error("Lỗi thêm yêu thích:", error);
            return res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [DELETE] /wishlist/delete
    async delete(req, res) {
        try {
            const MaKH = req.user.MaKH;
            const { MaSP } = req.body;

            if (!MaSP)
                return res.status(400).json({ message: "Thiếu mã sản phẩm" });

            const exist = await YeuThich.findOne({ where: { MaKH, MaSP } });
            if (!exist)
                return res.status(404).json({ message: "Sản phẩm không có trong yêu thích" });

            await exist.destroy();

            return res.status(200).json({ message: "Đã xóa khỏi yêu thích" });
        } catch (error) {
            console.error("Lỗi xóa yêu thích:", error);
            return res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }
}

module.exports = new wishlistController();
