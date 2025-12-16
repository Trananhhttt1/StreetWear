const { Op } = require("sequelize");
const SanPham = require("../models/SanPham");
const DanhMuc = require("../models/DanhMuc");
const Anh = require("../models/Anh");
const Mau = require("../models/Mau");
const KichCo = require("../models/KichCo");
const DanhGia = require("../models/DanhGia");
const SanPhamSizeMau = require("../models/SanPhamSizeMau");
const ChiTietKhuyenMai = require("../models/ChiTietKhuyenMai");
const KhuyenMai = require("../models/KhuyenMai");
const KhachHang = require("../models/KhachHang");
// Sản phẩm - Danh mục
SanPham.belongsTo(DanhMuc, { foreignKey: "MaDM" });
DanhMuc.hasMany(SanPham, { foreignKey: "MaDM" });
// Sản phẩm - Ảnh
SanPham.hasMany(Anh, { foreignKey: "MaSP" });
Anh.belongsTo(SanPham, { foreignKey: "MaSP" });
// Sản phẩm - SizeMau
SanPham.hasMany(SanPhamSizeMau, { foreignKey: "MaSP" });
SanPhamSizeMau.belongsTo(SanPham, { foreignKey: "MaSP" });
// SanPhamSizeMau - Màu
Mau.hasMany(SanPhamSizeMau, { foreignKey: "MaMau" });
SanPhamSizeMau.belongsTo(Mau, { foreignKey: "MaMau" });
// SanPhamSizeMau - Kích cỡ
KichCo.hasMany(SanPhamSizeMau, { foreignKey: "MaKichCo" });
SanPhamSizeMau.belongsTo(KichCo, { foreignKey: "MaKichCo" });
// Sản phẩm - Đánh giá
SanPham.hasMany(DanhGia, { foreignKey: "MaSP" });
DanhGia.belongsTo(SanPham, { foreignKey: "MaSP" });
//Sản phẩm - Chi tiết khuyến mãi
SanPham.hasMany(ChiTietKhuyenMai, { foreignKey: 'MaSP' });
ChiTietKhuyenMai.belongsTo(SanPham, { foreignKey: 'MaSP' });

KhuyenMai.hasMany(ChiTietKhuyenMai, { foreignKey: 'MaKM' });
ChiTietKhuyenMai.belongsTo(KhuyenMai, { foreignKey: 'MaKM' });

// [GET] products/home
exports.getHome = async (req, res) => {
    try {
        const products = await SanPham.findAll({
            include: [DanhMuc, Anh],
            order: [["createdAt", "DESC"]],
            limit: 12
        });
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// [GET] products/category/:categoryId
exports.getByCategory = async (req, res) => {
    const today = new Date();
    try {
        const { categoryId } = req.params;

        const products = await SanPham.findAll({
            where: { MaDM: categoryId },
            include: [
                { model: DanhMuc },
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
                },
                {
                    model: SanPhamSizeMau,
                    include: [{ model: Mau }, { model: KichCo }],
                },
            ],
        });

        res.json(products);
    } catch (err) {
        console.error("Lỗi lấy sản phẩm theo danh mục:", err);
        res.status(500).json({ message: err.message });
    }
};

// [GET] products/detail/:id
exports.getDetail = async (req, res) => {
    try {
        const { id } = req.params;
        const today = new Date();

        const product = await SanPham.findByPk(id, {
            include: [
                DanhMuc,
                Anh,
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
                },
                {
                    model: DanhGia,
                    include: [
                        {
                            model: KhachHang,
                            attributes: ["Ho", "Ten"]
                        }
                    ],
                    order: [["createdAt", "DESC"]]
                }
            ]
        });

        if (!product)
            return res.status(404).json({ message: "Không tìm thấy sản phẩm" });

        const sizeMau = await SanPhamSizeMau.findAll({
            where: { MaSP: id },
            include: [Mau, KichCo]
        });

        res.json({ product, sizeMau });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// [GET] products/search
exports.search = async (req, res) => {
    const today = new Date();
    try {
        const { q } = req.query;
        const products = await SanPham.findAll({
            where: {
                [Op.or]: [
                    { TenSP: { [Op.like]: `%${q}%` } },
                    { MoTa: { [Op.like]: `%${q}%` } }
                ]
            },
            include: [
                { model: DanhMuc },
                { model: Anh },
                {
                    model: ChiTietKhuyenMai,
                    include: [
                        {
                            model: KhuyenMai,
                            required: true, // bắt buộc có khuyến mãi còn hiệu lực
                            where: {
                                NgayBatDau: { [Op.lte]: today },
                                NgayKetThuc: { [Op.gte]: today },
                            },
                        },
                    ],
                },
                {
                    model: SanPhamSizeMau,
                    include: [{ model: Mau }, { model: KichCo }],
                },
            ],
        });
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


// [GET] products/related/:id
exports.relatedProducts = async (req, res) => {
    try {
        const today = new Date();
        const { id } = req.params;
        const product = await SanPham.findByPk(id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        const relatedProducts = await SanPham.findAll({
            where: {
                MaDM: product.MaDM,
                MaSP: { [Op.ne]: id }   // ✅ dùng MaSP thay vì id
            },
            include: [
                { model: DanhMuc },
                { model: Anh },
                {
                    model: SanPhamSizeMau,
                    include: [{ model: Mau }, { model: KichCo }],
                },
                {
                    model: ChiTietKhuyenMai,
                    include: [
                        {
                            model: KhuyenMai,
                            required: false, // bắt buộc có khuyến mãi còn hiệu lực
                            where: {
                                NgayBatDau: { [Op.lte]: today },
                                NgayKetThuc: { [Op.gte]: today },
                            },
                        },
                    ],
                },
            ],
            limit: 8
        });

        res.json(relatedProducts);
    } catch (err) {
        console.error("Error in relatedProducts:", err);
        res.status(500).json({ message: err.message });
    }
};


// [GET] products/new
exports.getNewProducts = async (req, res) => {
    const today = new Date();
    try {
        // Lấy thời điểm 15 ngày trước
        const fifteenDaysAgo = new Date();
        fifteenDaysAgo.setDate(fifteenDaysAgo.getDate() - 15);

        const products = await SanPham.findAll({
            where: {
                createdAt: {
                    [Op.gte]: fifteenDaysAgo, // chỉ lấy sản phẩm tạo trong 15 ngày gần nhất
                },
            },
            order: [['createdAt', 'DESC']], // sắp xếp mới nhất trước
            include: [
                { model: DanhMuc },
                { model: Anh },
                {
                    model: ChiTietKhuyenMai,
                    include: [
                        {
                            model: KhuyenMai,
                            required: true, // bắt buộc có khuyến mãi còn hiệu lực
                            where: {
                                NgayBatDau: { [Op.lte]: today },
                                NgayKetThuc: { [Op.gte]: today },
                            },
                        },
                    ],
                },
                {
                    model: SanPhamSizeMau,
                    include: [{ model: Mau }, { model: KichCo }],
                },
            ],
        });
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// [GET] products/discount
exports.getDiscountProducts = async (req, res) => {
    try {
        const today = new Date();
        const products = await SanPham.findAll({
            include: [
                {
                    model: ChiTietKhuyenMai,
                    required: true, 
                    include: [
                        {
                            model: KhuyenMai,
                            required: true, // bắt buộc có khuyến mãi còn hiệu lực
                            where: {
                                NgayBatDau: { [Op.lte]: today },
                                NgayKetThuc: { [Op.gte]: today },
                            },
                        },
                    ],
                },
                { model: DanhMuc },
                { model: Anh },
                {
                    model: SanPhamSizeMau,
                    include: [{ model: Mau }, { model: KichCo }],
                },
            ],
            order: [['createdAt', 'DESC']],
        });

        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
