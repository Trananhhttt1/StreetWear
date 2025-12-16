import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { authApi } from "../../api/authApi";
import { addressApi } from "../../api/addressApi";
import "./css/Account.css";
import "./css/Address.css";

export default function Address() {
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);
    const [addresses, setAddresses] = useState([]);
    const [loading, setLoading] = useState(true);

    // Bật tắt form thêm địa chỉ
    const [showForm, setShowForm] = useState(false);

    // Form thêm địa chỉ
    const [newAddr, setNewAddr] = useState({
        TinhThanh: "",
        QuanHuyen: "",
        PhuongXa: "",
        DiaChiCuThe: ""
    });

    // API tỉnh / huyện / xã
    const [provinces, setProvinces] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [wards, setWards] = useState([]);

    const token = localStorage.getItem("token");

    useEffect(() => {
        if (!token) {
            navigate("/auth");
            return;
        }

        async function loadData() {
            try {
                setLoading(true);

                const resProfile = await authApi.getProfile();
                const resAddr = await addressApi.getAll();

                setProfile(resProfile.data.khachHang);
                setAddresses(resAddr.data.addresses || []);

                // load tỉnh
                fetch("https://provinces.open-api.vn/api/p/")
                    .then(res => res.json())
                    .then(data => setProvinces(data));

            } catch {
                toast.error("Không thể tải địa chỉ");
            } finally {
                setLoading(false);
            }
        }

        loadData();
        document.title = "Danh sách địa chỉ";
    }, []);

    // chọn tỉnh
    const handleSelectProvince = async (e) => {
        const code = e.target.value;
        const selected = provinces.find(p => p.code == code);

        setNewAddr({
            ...newAddr,
            TinhThanh: selected?.name || "",
            QuanHuyen: "",
            PhuongXa: ""
        });

        const res = await fetch(`https://provinces.open-api.vn/api/p/${code}?depth=2`);
        const data = await res.json();
        setDistricts(data.districts);
        setWards([]);
    };

    // chọn huyện
    const handleSelectDistrict = async (e) => {
        const code = e.target.value;
        const selected = districts.find(d => d.code == code);

        setNewAddr({
            ...newAddr,
            QuanHuyen: selected?.name || "",
            PhuongXa: ""
        });

        const res = await fetch(`https://provinces.open-api.vn/api/d/${code}?depth=2`);
        const data = await res.json();
        setWards(data.wards);
    };

    // chọn xã
    const handleSelectWard = (e) => {
        const code = e.target.value;
        const selected = wards.find(w => w.code == code);

        setNewAddr({
            ...newAddr,
            PhuongXa: selected?.name || ""
        });
    };

    // Update field nhập địa chỉ cụ thể
    const handleInputChange = (e) => {
        setNewAddr({ ...newAddr, [e.target.name]: e.target.value });
    };

    // Đặt làm mặc định
    const setDefault = async (MaDC) => {
        try {
            await addressApi.setDefault(MaDC);
            toast.success("Cập nhật địa chỉ mặc định");

            setAddresses(addresses.map(a => ({
                ...a,
                MacDinh: a.MaDC === MaDC ? 1 : 0
            })));

        } catch {
            toast.error("Không thể cập nhật địa chỉ");
        }
    };

    // Xóa địa chỉ
    const deleteAddress = async (MaDC) => {
        if (!window.confirm("Xóa địa chỉ này?")) return;

        try {
            await addressApi.delete(MaDC);
            toast.success("Đã xóa địa chỉ");
            setAddresses(addresses.filter(a => a.MaDC !== MaDC));

        } catch {
            toast.error("Không thể xóa địa chỉ");
        }
    };

    // Thêm địa chỉ mới
    const handleAddAddress = async () => {
        const { TinhThanh, QuanHuyen, PhuongXa, DiaChiCuThe } = newAddr;

        if (!TinhThanh || !QuanHuyen || !PhuongXa || !DiaChiCuThe) {
            toast.error("Vui lòng nhập đầy đủ thông tin");
            return;
        }

        const formData = new FormData();
        formData.append("MaKH", profile.MaKH);
        formData.append("TinhThanh", TinhThanh);
        formData.append("QuanHuyen", QuanHuyen);
        formData.append("PhuongXa", PhuongXa);
        formData.append("DiaChiCuThe", DiaChiCuThe);
        formData.append("MacDinh", 0);

        try {
            const res = await addressApi.create(formData);
            const created = res.data.address;

            setAddresses([...addresses, created]);

            toast.success("Đã thêm địa chỉ");
            setShowForm(false);

            // Xóa form
            setNewAddr({
                TinhThanh: "",
                QuanHuyen: "",
                PhuongXa: "",
                DiaChiCuThe: ""
            });

        } catch {
            toast.error("Không thể thêm địa chỉ");
        }
    };

    if (loading)
        return <div className="text-center py-5"><h4>Đang tải...</h4></div>;

    return (
        <main className="account-page address-page">
            <div className="container">

                <div className="account-title">
                    <h1>Địa chỉ của bạn</h1>
                    <p>Quản lý danh sách địa chỉ nhận hàng</p>
                    <div className="underline"></div>
                </div>

                <div className="account-layout">

                    <div className="account-sidebar">
                        <h3>TÀI KHOẢN</h3>
                        <ul>
                            <li><Link to="/account">Thông tin tài khoản</Link></li>
                            <li><Link to="/list-orders">Đơn hàng</Link></li>
                            <li className="active">Danh sách địa chỉ</li>
                            <li onClick={() => {
                                localStorage.removeItem("token");
                                toast.info("Đã đăng xuất");
                                navigate("/auth");
                            }}>
                                Đăng xuất
                            </li>
                        </ul>
                    </div>

                    <div className="account-content">
                        <h3>DANH SÁCH ĐỊA CHỈ</h3>

                        <div className="address-list">
                            {addresses.length === 0 && (
                                <p>Bạn chưa có địa chỉ nào.</p>
                            )}

                            {addresses.map(addr => (
                                <div className="address-item" key={addr.MaDC}>
                                    <p><strong>{addr.TinhThanh}</strong></p>
                                    <p>{addr.QuanHuyen}</p>
                                    <p>{addr.PhuongXa}</p>
                                    <p>{addr.DiaChi}</p>

                                    {addr.MacDinh === 1 && (
                                        <span className="badge-default">Mặc định</span>
                                    )}

                                    <div className="address-actions">
                                        {addr.MacDinh === 0 && (
                                            <button
                                                className="btn-set-default"
                                                onClick={() => setDefault(addr.MaDC)}
                                            >
                                                Mặc định
                                            </button>
                                        )}
                                        <button
                                            className="btn-delete"
                                            onClick={() => deleteAddress(addr.MaDC)}
                                        >
                                            <i class="fas fa-trash delete-icon"></i>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* FORM THÊM ĐỊA CHỈ */}
                        <div className="add-address-container">
                            <button className="btn-add-address" onClick={() => setShowForm(!showForm)}>
                                {showForm ? "Đóng" : "+ Thêm địa chỉ mới"}
                            </button>

                            {showForm && (
                                <div className="address-form">
                                    <h3>Thêm địa chỉ mới</h3>

                                    <select onChange={handleSelectProvince}>
                                        <option value="">Tỉnh / Thành phố</option>
                                        {provinces.map(p => (
                                            <option key={p.code} value={p.code}>{p.name}</option>
                                        ))}
                                    </select>

                                    <select onChange={handleSelectDistrict} disabled={!newAddr.TinhThanh}>
                                        <option value="">Quận / Huyện</option>
                                        {districts.map(d => (
                                            <option key={d.code} value={d.code}>{d.name}</option>
                                        ))}
                                    </select>

                                    <select onChange={handleSelectWard} disabled={!newAddr.QuanHuyen}>
                                        <option value="">Phường / Xã</option>
                                        {wards.map(w => (
                                            <option key={w.code} value={w.code}>{w.name}</option>
                                        ))}
                                    </select>

                                    <input
                                        type="text"
                                        name="DiaChiCuThe"
                                        placeholder="Số nhà, đường..."
                                        value={newAddr.DiaChiCuThe}
                                        onChange={handleInputChange}
                                    />

                                    <button className="btn-save" onClick={handleAddAddress}>
                                        Lưu địa chỉ
                                    </button>
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </div>
        </main>
    );
}
