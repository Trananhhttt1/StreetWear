const { Op } = require("sequelize");
const KhuyenMai = require("../../models/KhuyenMai.js");

class PromotionsController {
    // [GET] /admin/promotions?page=&limit=&search=
    async index(req, res) {
        try {
            let { page = 1, limit = 10, search = "" } = req.query;
            page = parseInt(page);
            limit = parseInt(limit);
            const offset = (page - 1) * limit;

            const where = {};
            if (search) {
                where.TenChuongTrinh = { [Op.like]: `%${search}%` };
            }

            const { count, rows } = await KhuyenMai.findAndCountAll({
                where,
                limit,
                offset,
                order: [["createdAt", "DESC"]],
            });

            return res.status(200).json({
                data: rows,
                pagination: {
                    total: count,
                    page,
                    limit,
                    totalPages: Math.ceil(count / limit),
                },
            });
        } catch (error) {
            console.error("Lỗi lấy danh sách khuyến mãi:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [GET] /admin/promotions/:id
    async getById(req, res) {
        try {
            const { id } = req.params;
            const km = await KhuyenMai.findByPk(id);
            if (!km)
                return res.status(404).json({ message: "Không tìm thấy khuyến mãi" });

            res.status(200).json(km);
        } catch (error) {
            console.error("Lỗi lấy khuyến mãi:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [POST] /admin/promotions
    async create(req, res) {
        try {
            const { TenChuongTrinh, PhanTramKM, GiaKM, NgayBatDau, NgayKetThuc } = req.body;
            if (!TenChuongTrinh || (!PhanTramKM && !GiaKM))
                return res.status(400).json({ message: "Thiếu thông tin khuyến mãi" });

            const km = await KhuyenMai.create({
                TenChuongTrinh,
                PhanTramKM,
                GiaKM,
                NgayBatDau,
                NgayKetThuc,
            });

            res.status(201).json({ message: "Tạo khuyến mãi thành công", khuyenMai: km });
        } catch (error) {
            console.error("Lỗi tạo khuyến mãi:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [PUT] /admin/promotions/:id
    async update(req, res) {
        try {
            const { id } = req.params;
            const { TenChuongTrinh, PhanTramKM, GiaKM, NgayBatDau, NgayKetThuc } = req.body;

            const km = await KhuyenMai.findByPk(id);
            if (!km)
                return res.status(404).json({ message: "Không tìm thấy khuyến mãi" });

            if (TenChuongTrinh) km.TenChuongTrinh = TenChuongTrinh;
            if (PhanTramKM !== undefined) km.PhanTramKM = PhanTramKM;
            if (GiaKM !== undefined) km.GiaKM = GiaKM;
            if (NgayBatDau) km.NgayBatDau = NgayBatDau;
            if (NgayKetThuc) km.NgayKetThuc = NgayKetThuc;

            await km.save();
            res.status(200).json({ message: "Cập nhật khuyến mãi thành công" });
        } catch (error) {
            console.error("Lỗi cập nhật khuyến mãi:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [DELETE] /admin/promotions/:id
    async delete(req, res) {
        try {
            const { id } = req.params;
            const km = await KhuyenMai.findByPk(id);
            if (!km)
                return res.status(404).json({ message: "Không tìm thấy khuyến mãi" });

            await km.destroy();
            res.status(200).json({ message: "Xóa khuyến mãi thành công" });
        } catch (error) {
            console.error("Lỗi xóa khuyến mãi:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [GET] /admin/promotions/all
    async allPromotions(req, res) {
        try {
            const today = new Date();
            const promotions = await KhuyenMai.findAll({
                where: {
                    NgayBatDau: { [Op.lte]: today },
                    NgayKetThuc: { [Op.gte]: today },
                },
                order: [["createdAt", "DESC"]],
            });
            return res.status(200).json({ promotions });
        } catch (error) {
            console.error("Lỗi lấy khuyến mãi:", error);
            return res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }
}

module.exports = new PromotionsController();
