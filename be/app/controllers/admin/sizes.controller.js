const { Op } = require("sequelize");
const KichCo = require("../../models/KichCo.js");

class SizesController {
    // [GET] /admin/sizes?page=&limit=&search=
    async index(req, res) {
        try {
            let { page = 1, limit = 10, search = "" } = req.query;
            page = parseInt(page);
            limit = parseInt(limit);
            const offset = (page - 1) * limit;

            const where = {};
            if (search) {
                where.TenKichCo = { [Op.like]: `%${search}%` };
            }

            const { count, rows } = await KichCo.findAndCountAll({
                where,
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
            console.error("Lỗi lấy danh sách kích cỡ:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [GET] /admin/sizes/:id
    async getById(req, res) {
        try {
            const { id } = req.params;
            const size = await KichCo.findByPk(id);
            if (!size)
                return res.status(404).json({ message: "Không tìm thấy kích cỡ" });

            res.status(200).json(size);
        } catch (error) {
            console.error("Lỗi lấy kích cỡ:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [POST] /admin/sizes
    async create(req, res) {
        try {
            const { TenKichCo, MoTa } = req.body;
            if (!TenKichCo)
                return res.status(400).json({ message: "Tên kích cỡ không được để trống" });

            const existing = await KichCo.findOne({ where: { TenKichCo } });
            if (existing)
                return res.status(400).json({ message: "Kích cỡ đã tồn tại" });

            const size = await KichCo.create({ TenKichCo, MoTa });
            res.status(201).json({ message: "Tạo kích cỡ thành công", kichCo: size });
        } catch (error) {
            console.error("Lỗi tạo kích cỡ:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [PUT] /admin/sizes/:id
    async update(req, res) {
        try {
            const { id } = req.params;
            const { TenKichCo, MoTa } = req.body;

            const size = await KichCo.findByPk(id);
            if (!size)
                return res.status(404).json({ message: "Không tìm thấy kích cỡ" });

            if (TenKichCo) size.TenKichCo = TenKichCo;
            if (MoTa) size.MoTa = MoTa;

            await size.save();
            res.status(200).json({ message: "Cập nhật kích cỡ thành công" });
        } catch (error) {
            console.error("Lỗi cập nhật kích cỡ:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [DELETE] /admin/sizes/:id
    async delete(req, res) {
        try {
            const { id } = req.params;
            const size = await KichCo.findByPk(id);
            if (!size)
                return res.status(404).json({ message: "Không tìm thấy kích cỡ" });

            await size.destroy();
            res.status(200).json({ message: "Xóa kích cỡ thành công" });
        } catch (error) {
            console.error("Lỗi xóa kích cỡ:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [GET] /admin/sizes/all
    async allSizes(req, res) {
        try {
          const sizes = await KichCo.findAll();
          return res.status(200).json({ sizes });
        } catch (error) {
          console.error("Lỗi lấy kích cỡ:", error);
          return res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }
}

module.exports = new SizesController();
