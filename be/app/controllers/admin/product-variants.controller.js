const { Op } = require("sequelize");
const SanPhamSizeMau = require("../../models/SanPhamSizeMau.js");
const SanPham = require("../../models/SanPham.js");
const Mau = require("../../models/Mau.js");
const KichCo = require("../../models/KichCo.js");

class ProductVariantsController {
    // [GET] /admin/product-variants?page=&limit=&search=
    async index(req, res) {
        try {
            let { page = 1, limit = 10, search = "" } = req.query;
            page = parseInt(page);
            limit = parseInt(limit);
            const offset = (page - 1) * limit;

            // Join sản phẩm, màu, kích cỡ
            const where = {};
            if (search) {
                where["$SanPham.TenSP$"] = { [Op.like]: `%${search}%` };
            }

            const { count, rows } = await SanPhamSizeMau.findAndCountAll({
                where,
                limit,
                offset,
                order: [["createdAt", "DESC"]],
                include: [
                    { model: SanPham, attributes: ["MaSP", "TenSP"] },
                    { model: Mau, attributes: ["MaMau", "TenMau"] },
                    { model: KichCo, attributes: ["MaKichCo", "TenKichCo"] },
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
            console.error("Lỗi lấy danh sách biến thể sản phẩm:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [GET] /admin/product-variants/:id
    async getById(req, res) {
        try {
            const { id } = req.params;
            const variant = await SanPhamSizeMau.findByPk(id, {
                include: [
                    { model: SanPham, attributes: ["MaSP", "TenSP"] },
                    { model: Mau, attributes: ["MaMau", "TenMau"] },
                    { model: KichCo, attributes: ["MaKichCo", "TenKichCo"] },
                ],
            });
            if (!variant)
                return res.status(404).json({ message: "Không tìm thấy biến thể sản phẩm" });

            res.status(200).json(variant);
        } catch (error) {
            console.error("Lỗi lấy biến thể sản phẩm:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [POST] /admin/product-variants
    async create(req, res) {
        try {
            const { MaSP, MaKichCo, MaMau, SoLuongCon } = req.body;

            if (!MaSP || !MaKichCo || !MaMau)
                return res.status(400).json({ message: "Thiếu thông tin bắt buộc" });

            const existing = await SanPhamSizeMau.findOne({
                where: { MaSP, MaKichCo, MaMau },
            });
            if (existing)
                return res.status(400).json({ message: "Biến thể này đã tồn tại" });

            const HinhAnh = req.file ? req.file.filename : null;

            const variant = await SanPhamSizeMau.create({
                MaSP,
                MaKichCo,
                MaMau,
                SoLuongCon: SoLuongCon ?? 0,
            });

            // CẬP NHẬT TẤT CẢ HÌNH ẢNH CỦA CÙNG MaSP + MaMau
            if (HinhAnh) {
                await SanPhamSizeMau.update(
                    { HinhAnh: HinhAnh },
                    {
                        where: {
                            MaSP: MaSP,
                            MaMau: MaMau
                        }
                    }
                );
            }

            //Cập nhật toàn bộ ảnh có mã màu và mã sản phẩm

            res.status(201).json({
                message: "Tạo biến thể sản phẩm thành công",
                variant,
            });
        } catch (error) {
            console.error("Lỗi tạo biến thể sản phẩm:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [PUT] /admin/product-variants/:id
    async update(req, res) {
        try {
            const { id } = req.params;
            const { MaSP, MaKichCo, MaMau, SoLuongCon } = req.body;

            const variant = await SanPhamSizeMau.findByPk(id);
            if (!variant)
                return res.status(404).json({ message: "Không tìm thấy biến thể sản phẩm" });

            if (MaSP) variant.MaSP = MaSP;
            if (MaKichCo) variant.MaKichCo = MaKichCo;
            if (MaMau) variant.MaMau = MaMau;
            if (SoLuongCon !== undefined) variant.SoLuongCon = SoLuongCon;

            const HinhAnh = req.file ? req.file.filename : null;

            // CẬP NHẬT TẤT CẢ HÌNH ẢNH CỦA CÙNG MaSP + MaMau
            if (HinhAnh) {
                await SanPhamSizeMau.update(
                    { HinhAnh: HinhAnh },
                    {
                        where: {
                            MaSP: MaSP,
                            MaMau: MaMau
                        }
                    }
                );
            }
            
            await variant.save();
            res.status(200).json({ message: "Cập nhật biến thể thành công" });
        } catch (error) {
            console.error("Lỗi cập nhật biến thể:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [DELETE] /admin/product-variants/:id
    async delete(req, res) {
        try {
            const { id } = req.params;
            const variant = await SanPhamSizeMau.findByPk(id);
            if (!variant)
                return res.status(404).json({ message: "Không tìm thấy biến thể sản phẩm" });

            await variant.destroy();
            res.status(200).json({ message: "Xóa biến thể sản phẩm thành công" });
        } catch (error) {
            console.error("Lỗi xóa biến thể sản phẩm:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }
}

module.exports = new ProductVariantsController();
