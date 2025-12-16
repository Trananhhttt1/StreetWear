import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { authApi } from "../../api/authApi";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./css/Register.css";

export default function Auth() {
    const [form, setForm] = useState({
        Ho: "",
        Ten: "",
        GioiTinh: "",
        NgaySinh: "",
        Email: "",
        MatKhau: "",
        SoDienThoai: "",
        Tinh: "",
        Quan: "",
        Phuong: ""
    });

    // Code riêng để load API
    const [provinces, setProvinces] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [wards, setWards] = useState([]);

    useEffect(() => {
        document.title = "Tạo tài khoản";
        window.scrollTo(0, 0);

        fetch("https://provinces.open-api.vn/api/p/")
            .then((res) => res.json())
            .then((data) => setProvinces(data));
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // Tỉnh -> lấy NAME lưu form, dùng CODE load quận
    const handleSelectProvince = async (e) => {
        const code = e.target.value;
        const selected = provinces.find((p) => p.code == code);

        setForm({
            ...form,
            Tinh: selected ? selected.name : "",
            Quan: "",
            Phuong: ""
        });

        setDistricts([]);
        setWards([]);

        if (!code) return;

        const res = await fetch(`https://provinces.open-api.vn/api/p/${code}?depth=2`);
        const data = await res.json();

        setDistricts(data.districts);
    };

    // Quận -> lấy NAME lưu form, dùng CODE load phường
    const handleSelectDistrict = async (e) => {
        const code = e.target.value;
        const selected = districts.find((d) => d.code == code);

        setForm({
            ...form,
            Quan: selected ? selected.name : "",
            Phuong: ""
        });

        setWards([]);

        if (!code) return;

        const res = await fetch(`https://provinces.open-api.vn/api/d/${code}?depth=2`);
        const data = await res.json();

        setWards(data.wards);
    };

    // Phường -> lưu NAME
    const handleSelectWard = (e) => {
        const code = e.target.value;
        const selected = wards.find((w) => w.code == code);

        setForm({
            ...form,
            Phuong: selected ? selected.name : ""
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const { Ho, Ten, GioiTinh, NgaySinh, Email, MatKhau, SoDienThoai, Tinh, Quan, Phuong } = form;

        if (!Ho || !Ten || !GioiTinh || !NgaySinh || !Email || !MatKhau || !SoDienThoai || !Tinh || !Quan || !Phuong) {
            toast.error("Vui lòng nhập đầy đủ thông tin");
            return;
        }

        const formData = new FormData();
        for (const key in form) formData.append(key, form[key]);

        try {
            await authApi.register(formData);
            toast.success("Đăng ký thành công");
            window.location.href = "/";
        } catch (err) {
            const msg = err.response?.data?.message || "Đăng ký thất bại";
            toast.error(msg);
        }
    };

    return (
        <main className="register-page">
            <div className="container register-container">
                <div className="register-left">
                    <h1>Tạo tài khoản</h1>
                    <div className="underline" />
                </div>

                <div className="register-right">
                    <form onSubmit={handleSubmit} className="register-form">

                        <div className="row-2">
                            <input type="text" name="Ho" placeholder="Họ"
                                value={form.Ho} onChange={handleChange} />

                            <input type="text" name="Ten" placeholder="Tên"
                                value={form.Ten} onChange={handleChange} />
                        </div>

                        <div className="gender">
                            <label>
                                <input type="radio" name="GioiTinh" value="Nữ"
                                    checked={form.GioiTinh === "Nữ"}
                                    onChange={handleChange}
                                /> Nữ
                            </label>

                            <label>
                                <input type="radio" name="GioiTinh" value="Nam"
                                    checked={form.GioiTinh === "Nam"}
                                    onChange={handleChange}
                                /> Nam
                            </label>
                        </div>

                        <input type="date" name="NgaySinh"
                            value={form.NgaySinh} onChange={handleChange} />

                        <div className="row-2">
                            <input type="text" name="SoDienThoai"
                                placeholder="Số điện thoại"
                                value={form.SoDienThoai} onChange={handleChange} />

                            <input type="email" name="Email"
                                placeholder="Email"
                                value={form.Email} onChange={handleChange} />
                        </div>

                        <input type="password" name="MatKhau"
                            placeholder="Mật khẩu" value={form.MatKhau}
                            onChange={handleChange} />

                        {/* Tỉnh – Quận – Phường: NAME */}
                        <div className="row-3">
                            <select onChange={handleSelectProvince}>
                                <option value="">Tỉnh / Thành phố</option>
                                {provinces.map(p => (
                                    <option key={p.code} value={p.code}>{p.name}</option>
                                ))}
                            </select>

                            <select onChange={handleSelectDistrict} disabled={!form.Tinh}>
                                <option value="">Quận / Huyện</option>
                                {districts.map(d => (
                                    <option key={d.code} value={d.code}>{d.name}</option>
                                ))}
                            </select>

                            <select onChange={handleSelectWard} disabled={!form.Quan}>
                                <option value="">Phường / Xã</option>
                                {wards.map(w => (
                                    <option key={w.code} value={w.code}>{w.name}</option>
                                ))}
                            </select>
                        </div>

                        <button type="submit" className="btn-register">
                            ĐĂNG KÝ
                        </button>

                        <Link to="/" className="back-home">← Quay lại trang chủ</Link>
                    </form>
                </div>
            </div>
        </main>
    );
}
