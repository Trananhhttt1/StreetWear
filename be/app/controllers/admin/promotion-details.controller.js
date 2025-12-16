const { Op } = require("sequelize");
const ChiTietKhuyenMai = require("../../models/ChiTietKhuyenMai.js");
const SanPham = require("../../models/SanPham.js");
const KhuyenMai = require("../../models/KhuyenMai.js");

class PromotionDetailsController {
    // [GET] /admin/promotion-details?page=&limit=&search=
    async index(req, res) {
        try {
            let { page = 1, limit = 10, search = "" } = req.query;
            page = parseInt(page);
            limit = parseInt(limit);
            const offset = (page - 1) * limit;

            const where = {};
            if (search) {
                where["$SanPham.TenSP$"] = { [Op.like]: `%${search}%` };
            }

            const { count, rows } = await ChiTietKhuyenMai.findAndCountAll({
                where,
                limit,
                offset,
                order: [["createdAt", "DESC"]],
                include: [
                    { model: SanPham, attributes: ["MaSP", "TenSP"] },
                    { model: KhuyenMai, attributes: ["MaKM", "TenChuongTrinh"] },
                ],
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
            console.error("Lỗi lấy danh sách chi tiết khuyến mãi:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [GET] /admin/promotion-details/:MaKM/:MaSP
    async getById(req, res) {
        try {
            const { MaKM, MaSP } = req.params;
            const record = await ChiTietKhuyenMai.findOne({
                where: { MaKM, MaSP },
                include: [
                    { model: SanPham, attributes: ["MaSP", "TenSP"] },
                    { model: KhuyenMai, attributes: ["MaKM", "TenChuongTrinh"] },
                ],
            });

            if (!record)
                return res.status(404).json({ message: "Không tìm thấy chi tiết khuyến mãi" });

            res.status(200).json(record);
        } catch (error) {
            console.error("Lỗi lấy chi tiết khuyến mãi:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [POST] /admin/promotion-details
    async create(req, res) {
        try {
            const { MaKM, MaSPs } = req.body; // MaSPs là mảng sản phẩm
            if (!MaKM || !Array.isArray(MaSPs) || MaSPs.length === 0)
                return res.status(400).json({ message: "Thiếu mã khuyến mãi hoặc danh sách sản phẩm" });

            const km = await KhuyenMai.findByPk(MaKM);
            if (!km) return res.status(400).json({ message: "Khuyến mãi không tồn tại" });

            let inserted = [];
            for (const MaSP of MaSPs) {
                const sp = await SanPham.findByPk(MaSP);
                if (!sp) continue;

                const exists = await ChiTietKhuyenMai.findOne({ where: { MaKM, MaSP } });
                if (!exists) {
                    const record = await ChiTietKhuyenMai.create({ MaKM, MaSP });
                    inserted.push(record);
                }
            }

            if (inserted.length === 0)
                return res.status(400).json({ message: "Không có sản phẩm mới nào được thêm" });

            res.status(201).json({
                message: `Đã thêm ${inserted.length} sản phẩm vào khuyến mãi`,
                data: inserted,
            });
        } catch (error) {
            console.error("Lỗi thêm chi tiết khuyến mãi:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [DELETE] /admin/promotion-details/:MaKM/:MaSP
    async delete(req, res) {
        try {
            const { MaKM, MaSP } = req.params;
            const record = await ChiTietKhuyenMai.findOne({ where: { MaKM, MaSP } });
            if (!record)
                return res.status(404).json({ message: "Không tìm thấy chi tiết khuyến mãi" });

            await record.destroy();
            res.status(200).json({ message: "Xóa chi tiết khuyến mãi thành công" });
        } catch (error) {
            console.error("Lỗi xóa chi tiết khuyến mãi:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }
}

module.exports = new PromotionDetailsController();
