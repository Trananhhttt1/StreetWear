const { Op } = require("sequelize");
const DanhGia = require("../../models/DanhGia.js");
const SanPham = require("../../models/SanPham.js");
const KhachHang = require("../../models/KhachHang.js");
// === Thiết lập quan hệ ===
DanhGia.belongsTo(SanPham, { foreignKey: "MaSP" });
SanPham.hasMany(DanhGia, { foreignKey: "MaSP" });
DanhGia.belongsTo(KhachHang, { foreignKey: "MaKH" });
KhachHang.hasMany(DanhGia, { foreignKey: "MaKH" });
class ReviewsController {
    // [GET] /admin/reviews?page=&limit=&search=
    async index(req, res) {
        try {
            let { page = 1, limit = 10, search = "" } = req.query;
            page = parseInt(page);
            limit = parseInt(limit);
            const offset = (page - 1) * limit;

            const where = {};
            if (search) {
                where[Op.or] = [
                    { "$SanPham.TenSP$": { [Op.like]: `%${search}%` } },
                    { "$KhachHang.Ho$": { [Op.like]: `%${search}%` } },
                    { "$KhachHang.Ten$": { [Op.like]: `%${search}%` } },
                    { "$KhachHang.Email$": { [Op.like]: `%${search}%` } },
                ];
            }

            const { count, rows } = await DanhGia.findAndCountAll({
                where,
                limit,
                offset,
                include: [
                    { model: SanPham, attributes: ["MaSP", "TenSP"] },
                    { model: KhachHang, attributes: ["MaKH", "Ho", "Ten", "Email", "SoDienThoai"] },
                ],
                order: [["createdAt", "DESC"]],
            });

            res.status(200).json({
                data: rows,
                pagination: {
                    total: count,
                    page,
                    limit,
                    totalPages: Math.ceil(count / limit),
                },
            });
        } catch (error) {
            console.error("Lỗi lấy danh sách đánh giá:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [GET] /admin/reviews/:MaSP/:MaKH
    async getById(req, res) {
        try {
            const { MaSP, MaKH } = req.params;
            const dg = await DanhGia.findOne({
                where: { MaSP, MaKH },
                include: [
                    { model: SanPham, attributes: ["MaSP", "TenSP"] },
                    { model: KhachHang, attributes: ["MaKH", "Ho", "Ten", "Email", "SoDienThoai"] },
                ],
            });

            if (!dg)
                return res.status(404).json({ message: "Không tìm thấy đánh giá" });

            res.status(200).json(dg);
        } catch (error) {
            console.error("Lỗi lấy đánh giá:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [POST] /admin/reviews
    async create(req, res) {
        try {
            const { MaSP, MaKH, SoSao, NX_KichThuoc, NX_ChatLieu, BinhLuan } = req.body;
            if (!MaSP || !MaKH || !SoSao)
                return res.status(400).json({ message: "Thiếu thông tin bắt buộc" });

            const existing = await DanhGia.findOne({ where: { MaSP, MaKH } });
            if (existing)
                return res.status(400).json({ message: "Khách hàng đã đánh giá sản phẩm này" });

            const review = await DanhGia.create({
                MaSP,
                MaKH,
                SoSao,
                NX_KichThuoc,
                NX_ChatLieu,
                BinhLuan,
            });

            res.status(201).json({ message: "Thêm đánh giá thành công", review });
        } catch (error) {
            console.error("Lỗi tạo đánh giá:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [PUT] /admin/reviews/:MaSP/:MaKH
    async update(req, res) {
        try {
            const { MaSP, MaKH } = req.params;
            const { SoSao, NX_KichThuoc, NX_ChatLieu, BinhLuan } = req.body;

            const dg = await DanhGia.findOne({ where: { MaSP, MaKH } });
            if (!dg)
                return res.status(404).json({ message: "Không tìm thấy đánh giá" });

            if (SoSao !== undefined) dg.SoSao = SoSao;
            if (NX_KichThuoc) dg.NX_KichThuoc = NX_KichThuoc;
            if (NX_ChatLieu) dg.NX_ChatLieu = NX_ChatLieu;
            if (BinhLuan) dg.BinhLuan = BinhLuan;

            await dg.save();
            res.status(200).json({ message: "Cập nhật đánh giá thành công" });
        } catch (error) {
            console.error("Lỗi cập nhật đánh giá:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [DELETE] /admin/reviews/:MaSP/:MaKH
    async delete(req, res) {
        try {
            const { MaSP, MaKH } = req.params;
            const dg = await DanhGia.findOne({ where: { MaSP, MaKH } });
            if (!dg)
                return res.status(404).json({ message: "Không tìm thấy đánh giá" });

            await dg.destroy();
            res.status(200).json({ message: "Xóa đánh giá thành công" });
        } catch (error) {
            console.error("Lỗi xóa đánh giá:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }
}

module.exports = new ReviewsController();
