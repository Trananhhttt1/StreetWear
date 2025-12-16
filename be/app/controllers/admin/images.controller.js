const { Op } = require("sequelize");
const fs = require("fs");
const path = require("path");
const Anh = require("../../models/Anh.js");
const SanPham = require("../../models/SanPham.js");

class ImagesController {
    // [GET] /admin/images?page=&limit=&search=
    async index(req, res) {
        try {
            let { page = 1, limit = 10, search = "" } = req.query;
            page = parseInt(page);
            limit = parseInt(limit);
            const offset = (page - 1) * limit;

            const where = {};
            if (search) where["$SanPham.TenSP$"] = { [Op.like]: `%${search}%` };

            const { count, rows } = await Anh.findAndCountAll({
                where,
                include: [{ model: SanPham, attributes: ["MaSP", "TenSP"] }],
                limit,
                offset,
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
            console.error("Lỗi lấy danh sách ảnh:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [POST] /admin/images (upload nhiều file)
    async create(req, res) {
        try {
            const { MaSP } = req.body;
            const files = req.files;

            if (!MaSP || !files || files.length === 0)
                return res.status(400).json({ message: "Thiếu sản phẩm hoặc ảnh upload" });

            const product = await SanPham.findByPk(MaSP);
            if (!product) return res.status(400).json({ message: "Sản phẩm không tồn tại" });

            const created = [];
            for (const f of files) {
                const img = await Anh.create({
                    MaSP,
                    DuongDanHinhAnh: f.filename,
                });
                created.push(img);
            }

            res.status(201).json({
                message: "Tải lên ảnh thành công",
                data: created,
            });
        } catch (error) {
            console.error("Lỗi upload ảnh:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [DELETE] /admin/images/:id
    async delete(req, res) {
        try {
            const { id } = req.params;
            const img = await Anh.findByPk(id);
            if (!img) return res.status(404).json({ message: "Không tìm thấy ảnh" });

            const filePath = path.join(__dirname, "../../uploads", img.DuongDanHinhAnh);
            if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

            await img.destroy();
            res.status(200).json({ message: "Xóa ảnh thành công" });
        } catch (error) {
            console.error("Lỗi xóa ảnh:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }
}

module.exports = new ImagesController();
