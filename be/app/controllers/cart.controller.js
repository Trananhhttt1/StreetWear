const { Op } = require("sequelize");
const GioHang = require("../models/GioHang.js");
const GioHangChiTiet = require("../models/GioHangChiTiet.js");
const SanPhamSizeMau = require("../models/SanPhamSizeMau.js");
const SanPham = require("../models/SanPham.js");
const Mau = require("../models/Mau.js");
const KichCo = require("../models/KichCo.js");
const Anh = require("../models/Anh.js");
const KhuyenMai = require("../models/KhuyenMai.js");
const ChiTietKhuyenMai = require("../models/ChiTietKhuyenMai.js");
// ===== KHAI BÁO QUAN HỆ =====

// 1 giỏ hàng có nhiều chi tiết
GioHang.hasMany(GioHangChiTiet, { foreignKey: "MaGH" });
GioHangChiTiet.belongsTo(GioHang, { foreignKey: "MaGH" });

// mỗi chi tiết giỏ hàng thuộc 1 sản phẩm size màu
SanPhamSizeMau.hasMany(GioHangChiTiet, { foreignKey: "MaSSM" });
GioHangChiTiet.belongsTo(SanPhamSizeMau, { foreignKey: "MaSSM" });

// sản phẩm - màu - kích cỡ - ảnh
SanPham.hasMany(SanPhamSizeMau, { foreignKey: "MaSP" });
SanPhamSizeMau.belongsTo(SanPham, { foreignKey: "MaSP" });

Mau.hasMany(SanPhamSizeMau, { foreignKey: "MaMau" });
SanPhamSizeMau.belongsTo(Mau, { foreignKey: "MaMau" });

KichCo.hasMany(SanPhamSizeMau, { foreignKey: "MaKichCo" });
SanPhamSizeMau.belongsTo(KichCo, { foreignKey: "MaKichCo" });

SanPham.hasMany(Anh, { foreignKey: "MaSP" });
Anh.belongsTo(SanPham, { foreignKey: "MaSP" });


// liên kết khuyến mãi
ChiTietKhuyenMai.belongsTo(KhuyenMai, { foreignKey: "MaKM" });
KhuyenMai.hasMany(ChiTietKhuyenMai, { foreignKey: "MaKM" });

// liên kết sản phẩm với chi tiết khuyến mãi
SanPham.hasMany(ChiTietKhuyenMai, { foreignKey: "MaSP" });
ChiTietKhuyenMai.belongsTo(SanPham, { foreignKey: "MaSP" });

// ===== CONTROLLER =====
class cartController {
    // [GET] /cart/list
    async list(req, res) {
        const today = new Date();
        try {
            const MaKH = req.user.MaKH;
            const gioHang = await GioHang.findOne({ where: { MaKH } });
            if (!gioHang)
                return res.status(200).json({ items: [], message: "Giỏ hàng trống" });

            const items = await GioHangChiTiet.findAll({
                where: { MaGH: gioHang.MaGH },
                include: [
                    {
                        model: SanPhamSizeMau,
                        include: [
                            { model: SanPham, include: [
                                { model: Anh },
                                {
                                model: ChiTietKhuyenMai,
                                include: [
                                    {
                                        model: KhuyenMai,
                                        required: false,
                                        where: {
                                            NgayBatDau: { [Op.lte]: today },
                                            NgayKetThuc: { [Op.gte]: today },
                                        },
                                    },
                                ],
                            },] },
                            { model: Mau },
                            { model: KichCo },
                        ],
                    },
                ],
            });

            res.status(200).json({ gioHang, items });
        } catch (error) {
            console.error("Lỗi lấy danh sách giỏ hàng:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [POST] /cart/add
    async add(req, res) {
        try {
            const { MaSSM, SoLuongChonMua } = req.body;
            const MaKH = req.user.MaKH;

            // Lấy thông tin sản phẩm theo mã size-màu
            const ssm = await SanPhamSizeMau.findByPk(MaSSM, { include: [{ model: SanPham }] });
            if (!ssm || ssm.SoLuongCon < SoLuongChonMua)
                return res.status(400).json({ message: "Sản phẩm không đủ hàng" });

            const sanPham = ssm.SanPham;
            if (!sanPham) return res.status(400).json({ message: "Không tìm thấy sản phẩm" });

            // ====== Tính đơn giá ======
            // Kiểm tra có khuyến mãi còn hiệu lực không
            const today = new Date();
            const chiTietKM = await ChiTietKhuyenMai.findOne({
                where: { MaSP: sanPham.MaSP },
                include: [
                    {
                        model: KhuyenMai,
                        where: {
                            NgayBatDau: { [Op.lte]: today },
                            NgayKetThuc: { [Op.gte]: today },
                        },
                    },
                ],
            });

            let donGiaMua;
            if (chiTietKM && chiTietKM.KhuyenMai) {
                const km = chiTietKM.KhuyenMai;
                // Ưu tiên khuyến mãi theo phần trăm, nếu không có thì dùng giá KM cố định
                if (km.PhanTramKM && km.PhanTramKM > 0) {
                    donGiaMua = sanPham.GiaGoc * (1 - km.PhanTramKM / 100);
                } else if (km.GiaKM && km.GiaKM > 0) {
                    donGiaMua = km.GiaKM;
                } else {
                    donGiaMua = sanPham.GiaGoc;
                }
            } else {
                // Không có khuyến mãi
                donGiaMua = sanPham.GiaGoc;
            }

            // ====== Xử lý giỏ hàng ======
            let gioHang = await GioHang.findOne({ where: { MaKH } });
            if (!gioHang) gioHang = await GioHang.create({ MaKH });

            const existing = await GioHangChiTiet.findOne({
                where: { MaGH: gioHang.MaGH, MaSSM },
            });

            if (existing) {
                const newQty = existing.SoLuongChonMua + SoLuongChonMua;
                if (newQty > ssm.SoLuongCon)
                    return res.status(400).json({ message: "Vượt quá số lượng tồn" });
                existing.SoLuongChonMua = newQty;
                existing.DonGiaMua = donGiaMua;
                await existing.save();
            } else {
                await GioHangChiTiet.create({
                    MaGH: gioHang.MaGH,
                    MaSSM,
                    SoLuongChonMua,
                    DonGiaMua: donGiaMua,
                });
            }

            res.status(200).json({ message: "Đã thêm vào giỏ hàng" });
        } catch (error) {
            console.error("Lỗi thêm giỏ hàng:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [PUT] /cart/update
    async update(req, res) {
        try {
            const { MaSSM, SoLuongChonMua } = req.body;
            const MaKH = req.user.MaKH;

            const gioHang = await GioHang.findOne({ where: { MaKH } });
            if (!gioHang)
                return res.status(404).json({ message: "Chưa có giỏ hàng" });

            const ssm = await SanPhamSizeMau.findByPk(MaSSM);
            if (!ssm || ssm.SoLuongCon < SoLuongChonMua)
                return res.status(400).json({ message: "Không đủ hàng" });

            const item = await GioHangChiTiet.findOne({
                where: { MaGH: gioHang.MaGH, MaSSM },
            });
            if (!item)
                return res.status(404).json({ message: "Không tìm thấy sản phẩm trong giỏ" });

            item.SoLuongChonMua = SoLuongChonMua;
            await item.save();

            res.status(200).json({ message: "Cập nhật giỏ hàng thành công" });
        } catch (error) {
            console.error("Lỗi cập nhật giỏ hàng:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [DELETE] /cart/delete
    async delete(req, res) {
        try {
            const { MaSSM } = req.body;
            const MaKH = req.user.MaKH;

            const gioHang = await GioHang.findOne({ where: { MaKH } });
            if (!gioHang)
                return res.status(404).json({ message: "Chưa có giỏ hàng" });

            const item = await GioHangChiTiet.findOne({
                where: { MaGH: gioHang.MaGH, MaSSM },
            });
            if (!item)
                return res.status(404).json({ message: "Không tìm thấy sản phẩm trong giỏ" });

            await item.destroy();
            res.status(200).json({ message: "Đã xóa khỏi giỏ hàng" });
        } catch (error) {
            console.error("Lỗi xóa giỏ hàng:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [POST] /cart/sync
    async sync(req, res) {
        try {
            const MaKH = req.user.MaKH;
            const items = req.body;
            // [{ MaSSM, SoLuongChonMua }]

            if (!Array.isArray(items) || items.length === 0)
                return res.status(400).json({ message: "Dữ liệu không hợp lệ" });

            // Tìm hoặc tạo giỏ hàng
            let gioHang = await GioHang.findOne({ where: { MaKH } });
            if (!gioHang) gioHang = await GioHang.create({ MaKH });

            for (const item of items) {
                const { MaSSM, SoLuongChonMua } = item;

                const ssm = await SanPhamSizeMau.findByPk(MaSSM);
                if (!ssm) continue;

                const exist = await GioHangChiTiet.findOne({
                    where: { MaGH: gioHang.MaGH, MaSSM }
                });

                if (exist) {
                    // tăng số lượng
                    const newQty = exist.SoLuongChonMua + SoLuongChonMua;
                    if (newQty <= ssm.SoLuongCon) {
                        exist.SoLuongChonMua = newQty;
                        await exist.save();
                    }
                } else {
                    // lấy giá có khuyến mãi (nếu có)
                    const sp = await SanPham.findByPk(ssm.MaSP);

                    let donGiaMua = sp ? sp.GiaGoc : 0;
                    if (sp) {
                        const today = new Date();
                        const chiTietKM = await ChiTietKhuyenMai.findOne({
                            where: { MaSP: sp.MaSP },
                            include: [
                                {
                                    model: KhuyenMai,
                                    where: {
                                        NgayBatDau: { [Op.lte]: today },
                                        NgayKetThuc: { [Op.gte]: today },
                                    },
                                },
                            ],
                        });

                        if (chiTietKM && chiTietKM.KhuyenMai) {
                            const km = chiTietKM.KhuyenMai;
                            if (km.PhanTramKM && km.PhanTramKM > 0) {
                                donGiaMua = sp.GiaGoc * (1 - km.PhanTramKM / 100);
                            } else if (km.GiaKM && km.GiaKM > 0) {
                                donGiaMua = km.GiaKM;
                            }
                        }
                    }

                    if (SoLuongChonMua <= ssm.SoLuongCon) {
                        await GioHangChiTiet.create({
                            MaGH: gioHang.MaGH,
                            MaSSM,
                            SoLuongChonMua,
                            DonGiaMua: donGiaMua
                        });
                    }
                }
            }

            res.status(200).json({ message: "Đồng bộ giỏ hàng thành công" });
        } catch (error) {
            console.error("Lỗi sync giỏ hàng:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }
}

module.exports = new cartController();
