const KhachHang = require("../models/KhachHang.js");
const DiaChi = require("../models/DiaChi.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const SECRET_KEY = "secret_key"; // nên lưu trong biến môi trường

class AuthController {
    // [POST] /auth/register
    async register(req, res) {
        try {
            const { SoDienThoai, Ho, Ten, GioiTinh, Email, MatKhau, Tinh, Quan, Phuong } = req.body;
            if (!SoDienThoai || !Ho || !Ten || !GioiTinh || !Email || !MatKhau) {
                return res.status(400).json({ message: "Vui lòng nhập đầy đủ thông tin" });
            }

            if(!Tinh || !Quan || !Phuong){
                return res.status(400).json({ message: "Vui lòng nhập địa chỉ" });
            }

            const existing = await KhachHang.findOne({ where: { Email } });
            if (existing)
                return res.status(400).json({ message: "Email đã tồn tại" });

            const hashed = await bcrypt.hash(MatKhau, 10);
            const khach = await KhachHang.create({
                SoDienThoai,
                Ho,
                Ten,
                GioiTinh,
                Email,
                MatKhau: hashed,
            });

            //Lấy mã khách hàng
            let MaKH = khach.MaKH;
            const diaChi = await DiaChi.create({
                MaKH,
                TinhThanh: Tinh,
                QuanHuyen: Quan,
                PhuongXa: Phuong,
                MacDinh: 1
            });

            return res.status(201).json({ message: "Đăng ký thành công", khach });
        } catch (error) {
            console.error("Lỗi đăng ký:", error);
            return res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [POST] /auth/login
    async login(req, res) {
        try {
            const { Email, MatKhau } = req.body;
            if (!Email || !MatKhau)
                return res.status(400).json({ message: "Vui lòng nhập đầy đủ thông tin" });

            const khach = await KhachHang.findOne({ where: { Email } });
            if (!khach)
                return res.status(400).json({ message: "Email không tồn tại" });

            const match = await bcrypt.compare(MatKhau, khach.MatKhau);
            if (!match)
                return res.status(400).json({ message: "Sai mật khẩu" });

            // tạo JWT token
            const token = jwt.sign(
                { MaKH: khach.MaKH, Email: khach.Email },
                SECRET_KEY,
                { expiresIn: "7d" }
            );

            return res.status(200).json({
                message: "Đăng nhập thành công",
                token,
                khach: {
                    MaKH: khach.MaKH,
                    Ho: khach.Ho,
                    Ten: khach.Ten,
                    Email: khach.Email,
                    SoDienThoai: khach.SoDienThoai,
                },
            });
        } catch (error) {
            console.error("Lỗi đăng nhập:", error);
            return res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [GET] /auth/profile
    async profile(req, res) {
        try {
            const MaKH = req.user.MaKH; // lấy từ token middleware verifyToken
            const kh = await KhachHang.findByPk(MaKH, {
                attributes: { exclude: ["MatKhau"] }, // ẩn mật khẩu
            });

            if (!kh)
                return res.status(404).json({ message: "Không tìm thấy khách hàng" });

            res.status(200).json({ khachHang: kh });
        } catch (error) {
            console.error("Lỗi lấy thông tin khách hàng:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [PUT] /auth/profile
    async updateProfile(req, res) {
        try {
            const MaKH = req.user.MaKH;
            const { Ho, Ten, GioiTinh, Email, SoDienThoai } = req.body;

            const kh = await KhachHang.findByPk(MaKH);
            if (!kh)
                return res.status(404).json({ message: "Không tìm thấy khách hàng" });

            // chỉ cho phép cập nhật các trường cho phép
            kh.Ho = Ho ?? kh.Ho;
            kh.Ten = Ten ?? kh.Ten;
            kh.GioiTinh = GioiTinh ?? kh.GioiTinh;
            kh.Email = Email ?? kh.Email;
            kh.SoDienThoai = SoDienThoai ?? kh.SoDienThoai;

            await kh.save();

            res.status(200).json({ message: "Cập nhật thông tin thành công" });
        } catch (error) {
            console.error("Lỗi cập nhật thông tin:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }

    // [PUT] /auth/change-password
    async changePassword(req, res) {
        try {
            const MaKH = req.user.MaKH;
            const { oldPassword, newPassword } = req.body;

            if (!oldPassword || !newPassword)
                return res.status(400).json({ message: "Thiếu thông tin mật khẩu" });

            const kh = await KhachHang.findByPk(MaKH);
            if (!kh)
                return res.status(404).json({ message: "Không tìm thấy khách hàng" });

            const isMatch = await bcrypt.compare(oldPassword, kh.MatKhau);
            if (!isMatch)
                return res.status(400).json({ message: "Mật khẩu cũ không đúng" });

            const hashed = await bcrypt.hash(newPassword, 10);
            kh.MatKhau = hashed;
            await kh.save();

            res.status(200).json({ message: "Đổi mật khẩu thành công" });
        } catch (error) {
            console.error("Lỗi đổi mật khẩu:", error);
            res.status(500).json({ message: "Lỗi máy chủ" });
        }
    }
}

module.exports = new AuthController();
