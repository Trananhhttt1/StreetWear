const DiaChi = require("../models/DiaChi");
const KhachHang = require("../models/KhachHang");

// LẤY DANH SÁCH ĐỊA CHỈ
exports.index = async (req, res) => {
    try {
        const MaKH = req.user.MaKH; // authJWT đã decode và gắn vào req.user

        const addresses = await DiaChi.findAll({
            where: { MaKH },
            order: [["MacDinh", "DESC"], ["MaDC", "ASC"]],
        });

        return res.json({
            success: true,
            addresses,
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "Lỗi server khi lấy danh sách địa chỉ",
        });
    }
};

// THÊM ĐỊA CHỈ
exports.create = async (req, res) => {
    try {
        const MaKH = req.user.MaKH; // đã login
        const {
            TinhThanh,
            QuanHuyen,
            PhuongXa,
            DiaChiCuThe,
            MacDinh = 0,
        } = req.body;

        if (!TinhThanh || !QuanHuyen || !PhuongXa) {
            return res.status(400).json({
                success: false,
                message: "Thiếu thông tin địa chỉ",
            });
        }

        // Nếu thêm địa chỉ mặc định → tất cả địa chỉ khác về 0
        if (MacDinh == 1) {
            await DiaChi.update(
                { MacDinh: 0 },
                { where: { MaKH } }
            );
        }

        // Tạo địa chỉ mới
        const newAddress = await DiaChi.create({
            MaKH,
            TinhThanh,
            QuanHuyen,
            PhuongXa,
            DiaChi: DiaChiCuThe,
            MacDinh: 0,
        });

        return res.json({
            success: true,
            address: newAddress,
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "Không thể thêm địa chỉ",
        });
    }
};

// XÓA ĐỊA CHỈ
exports.delete = async (req, res) => {
    try {
        const MaKH = req.user.MaKH;
        const id = req.params.id;

        const addr = await DiaChi.findOne({
            where: { MaDC: id, MaKH },
        });

        if (!addr) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy địa chỉ",
            });
        }

        await addr.destroy();

        return res.json({
            success: true,
            message: "Đã xóa địa chỉ",
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "Không thể xóa địa chỉ",
        });
    }
};

// ĐẶT MẶC ĐỊNH ĐỊA CHỈ
exports.setDefault = async (req, res) => {
    try {
        const MaKH = req.user.MaKH;
        const MaDC = req.params.id;

        // Kiểm tra địa chỉ có thuộc về khách hàng không
        const addr = await DiaChi.findOne({
            where: { MaDC, MaKH }
        });

        if (!addr) {
            return res.status(404).json({
                success: false,
                message: "Không tìm thấy địa chỉ để đặt mặc định"
            });
        }

        // Bỏ mặc định toàn bộ địa chỉ của khách hàng
        await DiaChi.update(
            { MacDinh: 0 },
            { where: { MaKH } }
        );

        // Set địa chỉ này thành mặc định
        addr.MacDinh = 1;
        await addr.save();

        return res.json({
            success: true,
            message: "Đã đặt địa chỉ mặc định",
            address: addr
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "Không thể đặt mặc định địa chỉ",
        });
    }
};

