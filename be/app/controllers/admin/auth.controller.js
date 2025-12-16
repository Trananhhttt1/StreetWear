const NhanVien = require("../../models/NhanVien.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const SECRET_KEY = "secret_key"; // nên lưu trong biến môi trường

class AdminAuthController {
    // [POST] /admin/auth/login
    async login(req, res) {
        try {
            const { Email, MatKhau } = req.body;
            if (!Email || !MatKhau)
                return res.status(400).json({ message: "Vui lòng nhập đầy đủ thông tin" });

            const nv = await NhanVien.findOne({ where: { Email } });
            if (!nv)
                return res.status(400).json({ message: "Email không tồn tại" });

            const match = await bcrypt.compare(MatKhau, nv.MatKhau);
            if (!match)
                return res.status(400).json({ message: "Sai mật khẩu" });

            if (!nv.TrangThai)
                return res.status(403).json({ message: "Tài khoản đã bị khóa" });

            // tạo JWT token
            const token = jwt.sign(
                {
                    MaNV: nv.MaNV,
                    Email: nv.Email,
                    Quyen: nv.Quyen,   // admin | nhanvien
                    type: "employee"
                },
                SECRET_KEY,
                { expiresIn: "30d" }
            );

            return res.status(200).json({
                message: "Đăng nhập thành công",
                token,
                nhanVien: {
                    MaNV: nv.MaNV,
                    HoTen: nv.HoTen,
                    Email: nv.Email,
                    Quyen: nv.Quyen,
                },
            });
        } catch (error) {
            console.error("Lỗi đăng nhập nhân viên:", error);
            return res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [GET] /admin/auth/profile
    async profile(req, res) {
        try {
            const MaNV = req.user.MaNV; // từ token qua middleware authStaff
            const nv = await NhanVien.findByPk(MaNV, {
                attributes: { exclude: ["MatKhau"] },
            });

            if (!nv)
                return res.status(404).json({ message: "Không tìm thấy nhân viên" });

            res.status(200).json({ nhanVien: nv });
        } catch (error) {
            console.error("Lỗi lấy thông tin nhân viên:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [PUT] /admin/auth/profile
    async updateProfile(req, res) {
        try {
            const MaNV = req.user.MaNV;
            const { HoTen, SoDT, Email, DiaChi, SoCanCuocCD } = req.body;

            const nv = await NhanVien.findByPk(MaNV);
            if (!nv)
                return res.status(404).json({ message: "Không tìm thấy nhân viên" });

            nv.HoTen = HoTen ?? nv.HoTen;
            nv.SoDT = SoDT ?? nv.SoDT;
            nv.Email = Email ?? nv.Email;
            nv.DiaChi = DiaChi ?? nv.DiaChi;
            nv.SoCanCuocCD = SoCanCuocCD ?? nv.SoCanCuocCD;

            await nv.save();

            res.status(200).json({ message: "Cập nhật thông tin thành công" });
        } catch (error) {
            console.error("Lỗi cập nhật thông tin:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [PUT] /admin/auth/change-password
    async changePassword(req, res) {
        try {
            const MaNV = req.user.MaNV;
            const { oldPassword, newPassword } = req.body;

            if (!oldPassword || !newPassword)
                return res.status(400).json({ message: "Thiếu thông tin mật khẩu" });

            const nv = await NhanVien.findByPk(MaNV);
            if (!nv)
                return res.status(404).json({ message: "Không tìm thấy nhân viên" });

            const isMatch = await bcrypt.compare(oldPassword, nv.MatKhau);
            if (!isMatch)
                return res.status(400).json({ message: "Mật khẩu cũ không đúng" });

            const hashed = await bcrypt.hash(newPassword, 10);
            nv.MatKhau = hashed;
            await nv.save();

            res.status(200).json({ message: "Đổi mật khẩu thành công" });
        } catch (error) {
            console.error("Lỗi đổi mật khẩu:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }
}

module.exports = new AdminAuthController();
