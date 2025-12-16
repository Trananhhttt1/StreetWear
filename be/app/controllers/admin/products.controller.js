const { Op } = require("sequelize");
const SanPham = require("../../models/SanPham.js");
const DanhMuc = require("../../models/DanhMuc.js");
const Anh = require("../../models/Anh.js");
const DanhGia = require("../../models/DanhGia.js");
const SanPhamSizeMau = require("../../models/SanPhamSizeMau.js");
const ChiTietDonHang = require("../../models/ChiTietDonHang.js");
const GioHangChiTiet = require("../../models/GioHangChiTiet.js");

const path = require("path");

class ProductsController {
    // [GET] /admin/products
    // Hỗ trợ ?page=&limit=&search=
    async index(req, res) {
        try {
            let { page = 1, limit = 10, search = "" } = req.query;
            page = parseInt(page);
            limit = parseInt(limit);
            const offset = (page - 1) * limit;

            const where = {};
            if (search) {
                where.TenSP = { [Op.like]: `%${search}%` };
            }

            const { count, rows } = await SanPham.findAndCountAll({
                where,
                limit,
                offset,
                order: [["createdAt", "DESC"]],
                include: [{ model: DanhMuc, attributes: ["MaDM", "TenDM"] }],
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
            console.error("Lỗi lấy danh sách sản phẩm:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [GET] /admin/products/:id
    async getById(req, res) {
        try {
            const { id } = req.params;
            const sp = await SanPham.findByPk(id, {
                include: [{ model: DanhMuc, attributes: ["MaDM", "TenDM"] }],
            });
            if (!sp)
                return res.status(404).json({ message: "Không tìm thấy sản phẩm" });

            res.status(200).json(sp);
        } catch (error) {
            console.error("Lỗi lấy sản phẩm:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [POST] /admin/products
    async create(req, res) {
        try {
            const { MaDM, TenSP, MoTa, ChatLieu, GiaGoc } = req.body;

            if (!TenSP || !MaDM)
                return res.status(400).json({ message: "Thiếu tên sản phẩm hoặc danh mục" });

            const dm = await DanhMuc.findByPk(MaDM);
            if (!dm)
                return res.status(400).json({ message: "Danh mục không tồn tại" });

            const existing = await SanPham.findOne({ where: { TenSP } });
            if (existing)
                return res.status(400).json({ message: "Sản phẩm đã tồn tại" });

            const Mau = req.file ? req.file.filename : null;

            const sp = await SanPham.create({
                MaDM,
                TenSP,
                Mau,
                MoTa,
                ChatLieu,
                GiaGoc,
            });

            res.status(201).json({
                message: "Tạo sản phẩm thành công",
                sanPham: sp,
            });
        } catch (error) {
            console.error("Lỗi tạo sản phẩm:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [PUT] /admin/products/:id
    async update(req, res) {
        try {
            const { id } = req.params;
            const { MaDM, TenSP, MoTa, ChatLieu, GiaGoc } = req.body;

            const sp = await SanPham.findByPk(id);
            if (!sp)
                return res.status(404).json({ message: "Không tìm thấy sản phẩm" });

            if (MaDM) sp.MaDM = MaDM;
            if (TenSP) sp.TenSP = TenSP;
            if (MoTa) sp.MoTa = MoTa;
            if (ChatLieu) sp.ChatLieu = ChatLieu;
            if (GiaGoc) sp.GiaGoc = GiaGoc;

            // Nếu upload ảnh mới
            if (req.file) {
                sp.Mau = req.file.filename;
            }

            await sp.save();

            res.status(200).json({ message: "Cập nhật sản phẩm thành công" });
        } catch (error) {
            console.error("Lỗi cập nhật sản phẩm:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [DELETE] /admin/products/:id
    async delete(req, res) {
        try {
            const { id } = req.params;

            const sp = await SanPham.findByPk(id);
            if (!sp)
                return res.status(404).json({ message: "Không tìm thấy sản phẩm" });

            // Lấy mọi bản ghi Size–Màu thuộc sản phẩm
            const listSSM = await SanPhamSizeMau.findAll({
                where: { MaSP: id },
                attributes: ['MaSSM']
            });

            const maSSM = listSSM.map(x => x.MaSSM);

            // XÓA TRONG CHI TIẾT ĐƠN HÀNG (con)
            await ChiTietDonHang.destroy({
                where: { MaSSM: maSSM }
            });

            // XÓA TRONG GIỎ HÀNG CHI TIẾT (con)
            await GioHangChiTiet.destroy({
                where: { MaSSM: maSSM }
            });

            // XÓA SẢN PHẨM_SIZE_MÀU (cha của ChiTietDonHang + GioHangChiTiet)
            await SanPhamSizeMau.destroy({
                where: { MaSSM: maSSM }
            });

            // XÓA ẢNH
            await Anh.destroy({
                where: { MaSP: id }
            });

            // XÓA ĐÁNH GIÁ
            await DanhGia.destroy({
                where: { MaSP: id }
            });

            // XÓA SẢN PHẨM CUỐI CÙNG
            await sp.destroy();

            return res.status(200).json({ message: "Xóa sản phẩm thành công" });
        } catch (error) {
            console.error("Lỗi xóa sản phẩm:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [DELETE] /admin/products/all
    async allProducts(req, res) {
        try {
            const products = await SanPham.findAll();
            return res.status(200).json({ products });
        } catch (error) {
            console.error("Lỗi lấy sản phẩm:", error);
            return res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }
}

module.exports = new ProductsController();
