const { Op } = require("sequelize");
const Mau = require("../../models/Mau.js");
const path = require("path");

class ColorsController {
    // [GET] /admin/colors?page=&limit=&search=
    async index(req, res) {
        try {
            let { page = 1, limit = 10, search = "" } = req.query;
            page = parseInt(page);
            limit = parseInt(limit);
            const offset = (page - 1) * limit;

            const where = {};
            if (search) {
                where.TenMau = { [Op.like]: `%${search}%` };
            }

            const { count, rows } = await Mau.findAndCountAll({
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
            console.error("Lỗi lấy danh sách màu:", error);
            return res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [GET] /admin/colors/:id
    async getById(req, res) {
        try {
            const { id } = req.params;
            const color = await Mau.findByPk(id);
            if (!color)
                return res.status(404).json({ message: "Không tìm thấy màu" });

            res.status(200).json(color);
        } catch (error) {
            console.error("Lỗi lấy màu:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [POST] /admin/colors
    async create(req, res) {
        try {
            const { TenMau } = req.body;
            const HinhAnh = req.file ? req.file.filename : null;

            if (!TenMau)
                return res.status(400).json({ message: "Tên màu không được để trống" });

            const existing = await Mau.findOne({ where: { TenMau } });
            if (existing)
                return res.status(400).json({ message: "Màu đã tồn tại" });

            const color = await Mau.create({ TenMau, HinhAnh });
            res.status(201).json({ message: "Tạo màu thành công", mau: color });
        } catch (error) {
            console.error("Lỗi tạo màu:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [PUT] /admin/colors/:id
    async update(req, res) {
        try {
            const { id } = req.params;
            const { TenMau } = req.body;
            const HinhAnh = req.file ? req.file.filename : null;

            const color = await Mau.findByPk(id);
            if (!color)
                return res.status(404).json({ message: "Không tìm thấy màu" });

            if (TenMau) color.TenMau = TenMau;
            if (HinhAnh) color.HinhAnh = HinhAnh; // nếu có file upload thì cập nhật

            await color.save();
            res.status(200).json({ message: "Cập nhật màu thành công" });
        } catch (error) {
            console.error("Lỗi cập nhật màu:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [DELETE] /admin/colors/:id
    async delete(req, res) {
        try {
            const { id } = req.params;
            const color = await Mau.findByPk(id);
            if (!color)
                return res.status(404).json({ message: "Không tìm thấy màu" });

            await color.destroy();
            res.status(200).json({ message: "Xóa màu thành công" });
        } catch (error) {
            console.error("Lỗi xóa màu:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [GET] /admin/colors/all
    async allColors(req, res) {
        try {
          const colors = await Mau.findAll();
          return res.status(200).json({ colors });
        } catch (error) {
          console.error("Lỗi lấy màu:", error);
          return res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }
}

module.exports = new ColorsController();
