const { Op } = require("sequelize");
const DonHang = require("../../models/DonHang.js");
const PhuongThucThanhToan = require("../../models/PhuongThucThanhToan.js");
const NhanVien = require("../../models/NhanVien.js");
const KhachHang = require("../../models/KhachHang.js");
const ChiTietDonHang = require("../../models/ChiTietDonHang.js");
const SanPhamSizeMau = require("../../models/SanPhamSizeMau.js");
const SanPham = require("../../models/SanPham.js");
const Mau = require("../../models/Mau.js");
const KichCo = require("../../models/KichCo.js");
const Anh = require("../../models/Anh.js");

// Quan hệ đơn hàng
DonHang.belongsTo(PhuongThucThanhToan, { foreignKey: "MaPTTT" });
PhuongThucThanhToan.hasMany(DonHang, { foreignKey: "MaPTTT" });
DonHang.belongsTo(NhanVien, { foreignKey: "MaNV" });
NhanVien.hasMany(DonHang, { foreignKey: "MaNV" });
DonHang.belongsTo(KhachHang, { foreignKey: "MaKH" });
KhachHang.hasMany(DonHang, { foreignKey: "MaKH" });

// Quan hệ chi tiết đơn hàng
DonHang.hasMany(ChiTietDonHang, { foreignKey: "MaDH" });
ChiTietDonHang.belongsTo(DonHang, { foreignKey: "MaDH" });
SanPhamSizeMau.hasMany(ChiTietDonHang, { foreignKey: "MaSSM" });
ChiTietDonHang.belongsTo(SanPhamSizeMau, { foreignKey: "MaSSM" });

// Quan hệ sản phẩm
SanPham.hasMany(SanPhamSizeMau, { foreignKey: "MaSP" });
SanPhamSizeMau.belongsTo(SanPham, { foreignKey: "MaSP" });
Mau.hasMany(SanPhamSizeMau, { foreignKey: "MaMau" });
SanPhamSizeMau.belongsTo(Mau, { foreignKey: "MaMau" });
KichCo.hasMany(SanPhamSizeMau, { foreignKey: "MaKichCo" });
SanPhamSizeMau.belongsTo(KichCo, { foreignKey: "MaKichCo" });
SanPham.hasMany(Anh, { foreignKey: "MaSP" });
Anh.belongsTo(SanPham, { foreignKey: "MaSP" });
class OrdersController {
    // [GET] /admin/orders?page=&limit=&search=
    async index(req, res) {
        try {
            let { page = 1, limit = 10, search = "" } = req.query;
            page = parseInt(page);
            limit = parseInt(limit);
            const offset = (page - 1) * limit;

            const where = {};
            if (search) {
                where[Op.or] = [
                    { HoTenNguoiNhan: { [Op.like]: `%${search}%` } },
                    { SoDTNguoiNhan: { [Op.like]: `%${search}%` } },
                    { TrangThai: { [Op.like]: `%${search}%` } }
                ];
            }

            const { count, rows } = await DonHang.findAndCountAll({
                where,
                limit,
                offset,
                order: [["createdAt", "DESC"]],
                include: [
                    { model: PhuongThucThanhToan, attributes: ["MaPTTT", "TenPTTT"] },
                    { model: NhanVien, attributes: ["MaNV", "HoTen"] },
                    { model: KhachHang, attributes: ["MaKH", "Ho", "Ten", "Email"] },
                    {
                        model: ChiTietDonHang,
                        include: [
                            {
                                model: SanPhamSizeMau,
                                include: [
                                    { 
                                        model: SanPham, 
                                        include: [{ model: Anh }] 
                                    },
                                    { model: Mau },
                                    { model: KichCo },
                                ],
                            },
                        ],
                    },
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
            console.error("Lỗi lấy danh sách đơn hàng:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [GET] /admin/orders/:id
    async getById(req, res) {
        try {
            const { id } = req.params;
            const order = await DonHang.findByPk(id, {
                include: [
                    { model: PhuongThucThanhToan, attributes: ["TenPTTT"] },
                    { model: NhanVien, attributes: ["HoTen"] },
                    { model: KhachHang, attributes: ["Ho", "Ten", "Email", "SoDienThoai"] },
                    {
                        model: ChiTietDonHang,
                        include: [
                            {
                                model: SanPhamSizeMau,
                                include: [
                                    { 
                                        model: SanPham, 
                                        include: [{ model: Anh }] 
                                    },
                                    { model: Mau },
                                    { model: KichCo },
                                ],
                            },
                        ],
                    },
                ],
            });

            if (!order)
                return res.status(404).json({ message: "Không tìm thấy đơn hàng" });

            res.status(200).json(order);
        } catch (error) {
            console.error("Lỗi lấy đơn hàng:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [PUT] /admin/orders/:id/status
    async updateStatus(req, res) {
        try {
            const { id } = req.params;
            const { TrangThai } = req.body;

            const order = await DonHang.findByPk(id);
            if (!order)
                return res.status(404).json({ message: "Không tìm thấy đơn hàng" });

            order.TrangThai = TrangThai;
            await order.save();

            res.status(200).json({ message: "Cập nhật trạng thái thành công" });
        } catch (error) {
            console.error("Lỗi cập nhật trạng thái:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [PUT] /admin/orders/:id
    async update(req, res) {
        try {
            const { id } = req.params;
            const {
                NgayDat,
                TrangThai,
                MaNV,
                MaPTTT,
                MaKH,
                HoTenNguoiNhan,
                SoDTNguoiNhan,
                DiaChiNhanHang,
                TongTien,
            } = req.body;

            const order = await DonHang.findByPk(id);
            if (!order)
                return res.status(404).json({ message: "Không tìm thấy đơn hàng" });

            if (NgayDat) order.NgayDat = NgayDat;
            if (TrangThai) order.TrangThai = TrangThai;
            if (MaNV) order.MaNV = MaNV;
            if (MaPTTT) order.MaPTTT = MaPTTT;
            if (MaKH) order.MaKH = MaKH;
            if (HoTenNguoiNhan) order.HoTenNguoiNhan = HoTenNguoiNhan;
            if (SoDTNguoiNhan) order.SoDTNguoiNhan = SoDTNguoiNhan;
            if (DiaChiNhanHang) order.DiaChiNhanHang = DiaChiNhanHang;
            if (TongTien) order.TongTien = TongTien;

            await order.save();
            res.status(200).json({ message: "Cập nhật đơn hàng thành công" });
        } catch (error) {
            console.error("Lỗi cập nhật đơn hàng:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [DELETE] /admin/orders/:id
    async delete(req, res) {
        try {
            const { id } = req.params;
            const order = await DonHang.findByPk(id);
            if (!order)
                return res.status(404).json({ message: "Không tìm thấy đơn hàng" });

            await ChiTietDonHang.destroy({
                where: { MaDH: id }
            });

            await order.destroy();
            res.status(200).json({ message: "Xóa đơn hàng thành công" });
        } catch (error) {
            console.error("Lỗi xóa đơn hàng:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }
}

module.exports = new OrdersController();
