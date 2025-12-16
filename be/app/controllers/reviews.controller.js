const DanhGia = require("../models/DanhGia");
const SanPham = require("../models/SanPham");
const KhachHang = require("../models/KhachHang");

class ReviewController {

    // Tạo đánh giá
    async create(req, res) {
        try {
            const MaKH = req.user.MaKH;
            const { MaSP, SoSao, NX_KichThuoc, NX_ChatLieu, BinhLuan } = req.body;

            if (!MaSP || !SoSao)
                return res.status(400).json({ message: "Thiếu dữ liệu" });

            const DonHang = require("../models/DonHang");
            const ChiTietDonHang = require("../models/ChiTietDonHang");
            const SanPhamSizeMau = require("../models/SanPhamSizeMau");

            const daMua = await ChiTietDonHang.findOne({
                include: [
                    {
                        model: DonHang,
                        where: { MaKH, TrangThai: "Hoàn thành" }
                    },
                    {
                        model: SanPhamSizeMau,
                        include: [{ model: SanPham, where: { MaSP } }]
                    }
                ]
            });

            if (!daMua)
                return res.status(403).json({ message: "Bạn chưa mua sản phẩm này" });

            const existed = await DanhGia.findOne({ where: { MaKH, MaSP } });
            if (existed)
                return res.status(400).json({ message: "Bạn đã đánh giá rồi" });

            const dg = await DanhGia.create({
                MaSP,
                MaKH,
                SoSao,
                NX_KichThuoc,
                NX_ChatLieu,
                BinhLuan
            });

            return res.status(200).json({ message: "OK", data: dg });

        } catch (error) {
            console.error("Error review:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // Lấy danh sách đánh giá theo sản phẩm
    async listByProduct(req, res) {
        try {
            const { MaSP } = req.params;

            const data = await DanhGia.findAll({
                where: { MaSP },
                include: [
                    {
                        model: KhachHang,
                        attributes: ["MaKH", "HoTen"]
                    }
                ],
                order: [["createdAt", "DESC"]]
            });

            res.status(200).json({ data });

        } catch (error) {
            console.error("Error listByProduct:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // Lấy danh sách đánh giá của chính khách hàng
    async listByUser(req, res) {
        try {
            const MaKH = req.user.MaKH;

            const data = await DanhGia.findAll({
                where: { MaKH },
                include: [
                    {
                        model: SanPham,
                        attributes: ["MaSP", "TenSP", "Gia"]
                    }
                ],
                order: [["createdAt", "DESC"]]
            });

            res.status(200).json({ data });

        } catch (error) {
            console.error("Error listByUser:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }
}

module.exports = new ReviewController();
