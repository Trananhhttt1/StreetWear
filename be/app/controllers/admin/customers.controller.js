const { Op } = require("sequelize");
const bcrypt = require("bcryptjs");
const KhachHang = require("../../models/KhachHang.js");

class CustomersController {
    // [GET] /admin/customers?page=&limit=&search=
    async index(req, res) {
        try {
            let { page = 1, limit = 10, search = "" } = req.query;
            page = parseInt(page);
            limit = parseInt(limit);
            const offset = (page - 1) * limit;

            const where = {};
            if (search) {
                where[Op.or] = [
                    { Ho: { [Op.like]: `%${search}%` } },
                    { Ten: { [Op.like]: `%${search}%` } },
                    { Email: { [Op.like]: `%${search}%` } },
                    { SoDienThoai: { [Op.like]: `%${search}%` } },
                ];
            }

            const { count, rows } = await KhachHang.findAndCountAll({
                where,
                limit,
                offset,
                order: [["createdAt", "DESC"]],
                attributes: { exclude: ["MatKhau"] },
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
            console.error("Lỗi lấy danh sách khách hàng:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [GET] /admin/customers/:id
    async getById(req, res) {
        try {
            const { id } = req.params;
            const kh = await KhachHang.findByPk(id, {
                attributes: { exclude: ["MatKhau"] },
            });

            if (!kh)
                return res.status(404).json({ message: "Không tìm thấy khách hàng" });

            res.status(200).json(kh);
        } catch (error) {
            console.error("Lỗi lấy khách hàng:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [POST] /admin/customers
    async create(req, res) {
        try {
            const { SoDienThoai, Ho, Ten, GioiTinh, Email, MatKhau } = req.body;
            if (!Ho || !Ten || !Email || !MatKhau)
                return res.status(400).json({ message: "Thiếu thông tin bắt buộc" });

            const existing = await KhachHang.findOne({ where: { Email } });
            if (existing)
                return res.status(400).json({ message: "Email đã tồn tại" });

            const hashed = await bcrypt.hash(MatKhau, 10);
            const kh = await KhachHang.create({
                SoDienThoai,
                Ho,
                Ten,
                GioiTinh,
                Email,
                MatKhau: hashed,
            });

            res.status(201).json({ message: "Tạo khách hàng thành công", khachHang: kh });
        } catch (error) {
            console.error("Lỗi tạo khách hàng:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [PUT] /admin/customers/:id/status
    async updateStatus(req, res) {
        try {
            const { id } = req.params;
            let { TrangThai } = req.body;

            // Ép kiểu sang 0/1
            TrangThai = TrangThai === true || TrangThai === "1" || TrangThai === 1 ? 1 : 0;

            const kh = await KhachHang.findByPk(id);
            if (!kh)
                return res.status(404).json({ message: "Không tìm thấy khách hàng" });

            kh.TrangThai = TrangThai;
            await kh.save();

            res.status(200).json({ message: "Cập nhật trạng thái thành công", TrangThai });
        } catch (err) {
            console.error("Lỗi cập nhật trạng thái:", err);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [PUT] /admin/customers/:id
    async update(req, res) {
        try {
            const { id } = req.params;
            const { SoDienThoai, Ho, Ten, GioiTinh, Email, TrangThai } = req.body;

            const kh = await KhachHang.findByPk(id);
            if (!kh)
                return res.status(404).json({ message: "Không tìm thấy khách hàng" });

            if (Ho) kh.Ho = Ho;
            if (Ten) kh.Ten = Ten;
            if (GioiTinh) kh.GioiTinh = GioiTinh;
            if (Email) kh.Email = Email;
            if (SoDienThoai) kh.SoDienThoai = SoDienThoai;
            if (TrangThai !== undefined) kh.TrangThai = TrangThai;

            await kh.save();
            res.status(200).json({ message: "Cập nhật thông tin khách hàng thành công" });
        } catch (error) {
            console.error("Lỗi cập nhật khách hàng:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [DELETE] /admin/customers/:id
    async delete(req, res) {
        try {
            const { id } = req.params;
            const kh = await KhachHang.findByPk(id);
            if (!kh)
                return res.status(404).json({ message: "Không tìm thấy khách hàng" });

            await kh.destroy();
            res.status(200).json({ message: "Xóa khách hàng thành công" });
        } catch (error) {
            console.error("Lỗi xóa khách hàng:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }
}

module.exports = new CustomersController();
