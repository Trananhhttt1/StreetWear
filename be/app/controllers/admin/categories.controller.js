const { Op } = require("sequelize");
const DanhMuc = require("../../models/DanhMuc.js");

class CategoriesController {
    // [GET] /admin/categories?page=&limit=&search=
    async index(req, res) {
        try {
            let { page = 1, limit = 10, search = "" } = req.query;
            page = parseInt(page);
            limit = parseInt(limit);
            const offset = (page - 1) * limit;

            const where = {};
            if (search) {
                where.TenDM = { [Op.like]: `%${search}%` };
            }

            // Lấy danh sách phân trang
            const { count, rows } = await DanhMuc.findAndCountAll({
                where,
                limit,
                offset,
                order: [["createdAt", "DESC"]],
            });

            // Lấy toàn bộ danh mục để map tên cha
            const all = await DanhMuc.findAll();
            const mapDM = {};
            all.forEach((dm) => {
                mapDM[dm.MaDM] = dm.TenDM;
            });

            // Thêm TenDanhMucCha vào kết quả
            const result = rows.map((item) => ({
                ...item.dataValues,
                TenDanhMucCha: item.DanhMucCha ? mapDM[item.DanhMucCha] || null : null
            }));

            return res.status(200).json({
                data: result,
                pagination: {
                    total: count,
                    page,
                    limit,
                    totalPages: Math.ceil(count / limit),
                },
            });
        } catch (error) {
            return res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [GET] /admin/categories/:id
    async getById(req, res) {
        try {
            const { id } = req.params;
            const dm = await DanhMuc.findByPk(id);

            if (!dm)
                return res.status(404).json({ message: "Không tìm thấy danh mục" });

            return res.status(200).json(dm);
        } catch (error) {
            return res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [POST] /admin/categories
    async create(req, res) {
        try {
            const { TenDM, DanhMucCha = null } = req.body;

            if (!TenDM)
                return res.status(400).json({ message: "Tên danh mục không được để trống" });

            const exist = await DanhMuc.findOne({ where: { TenDM } });
            if (exist)
                return res.status(400).json({ message: "Danh mục đã tồn tại" });

            const dm = await DanhMuc.create({
                TenDM,
                DanhMucCha: DanhMucCha || null
            });

            return res.status(201).json({
                message: "Tạo danh mục thành công",
                danhMuc: dm
            });
        } catch (error) {
            return res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [PUT] /admin/categories/:id
    async update(req, res) {
        try {
            const { id } = req.params;
            const { TenDM, DanhMucCha } = req.body;

            const dm = await DanhMuc.findByPk(id);
            if (!dm)
                return res.status(404).json({ message: "Không tìm thấy danh mục" });

            if (TenDM) dm.TenDM = TenDM;
            if (DanhMucCha !== undefined) dm.DanhMucCha = DanhMucCha || null;

            await dm.save();

            return res.status(200).json({ message: "Cập nhật danh mục thành công" });
        } catch (error) {
            return res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [DELETE] /admin/categories/:id
    async delete(req, res) {
        try {
            const { id } = req.params;

            const dm = await DanhMuc.findByPk(id);
            if (!dm)
                return res.status(404).json({ message: "Không tìm thấy danh mục" });

            await dm.destroy();
            return res.status(200).json({ message: "Xóa danh mục thành công" });
        } catch (error) {
            return res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [GET] /admin/all
    async allCategories(req, res) {
        try {
            const categories = await DanhMuc.findAll({ order: [["TenDM", "ASC"]] });
            return res.status(200).json({ categories });
        } catch (error) {
            return res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }
}

module.exports = new CategoriesController();
