import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { cartApi } from "../../api/cartApi";
import { orderApi } from "../../api/orderApi";
import { addressApi } from "../../api/addressApi";
import { formatCurrency } from "../../utils/formatCurrency";
import { toast } from "react-toastify";
import "./css/Checkout.css";

export default function Checkout() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const [cart, setCart] = useState({ items: [] });
    const [loading, setLoading] = useState(true);

    const [HoTen, setHoTen] = useState("");
    const [SoDT, setSoDT] = useState("");
    const [DiaChi, setDiaChi] = useState("");
    const [MaPTTT, setMaPTTT] = useState(1);

    const [addresses, setAddresses] = useState([]);
    const [selectedAddress, setSelectedAddress] = useState(null);

    const [showForm, setShowForm] = useState(false);
    const [newAddr, setNewAddr] = useState({
        TinhThanh: "",
        QuanHuyen: "",
        PhuongXa: "",
        DiaChiCuThe: "",
    });

    const [provinces, setProvinces] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [wards, setWards] = useState([]);

    useEffect(() => {
        if (!token) {
            navigate("/cart");
            toast.error("Bạn cần đăng nhập để thanh toán");
            return;
        }

        async function load() {
            const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
            if (storedUser.HoTen) setHoTen(storedUser.HoTen);
            if (storedUser.SoDienThoai) setSoDT(storedUser.SoDienThoai);

            const cartRes = await cartApi.getAll();
            const addrRes = await addressApi.getAll();

            setCart(cartRes.data || { items: [] });
            setAddresses(addrRes.data.addresses || []);

            fetch("https://provinces.open-api.vn/api/p/")
                .then(res => res.json())
                .then(data => setProvinces(data));

            setLoading(false);
        }

        load();
        window.scrollTo(0, 0);
        document.title = "Thanh toán";
    }, [token]);

    const selectAddr = (addr) => {
        setSelectedAddress(addr);
        setDiaChi(addr.DiaChi);
    };

    const selectProvince = async (e) => {
        const code = e.target.value;
        const p = provinces.find(x => x.code == code);

        setNewAddr({
            ...newAddr,
            TinhThanh: p?.name || "",
            QuanHuyen: "",
            PhuongXa: ""
        });

        const res = await fetch(`https://provinces.open-api.vn/api/p/${code}?depth=2`);
        const data = await res.json();
        setDistricts(data.districts);
        setWards([]);
    };

    const selectDistrict = async (e) => {
        const code = e.target.value;
        const d = districts.find(x => x.code == code);

        setNewAddr({
            ...newAddr,
            QuanHuyen: d?.name || "",
            PhuongXa: ""
        });

        const res = await fetch(`https://provinces.open-api.vn/api/d/${code}?depth=2`);
        const data = await res.json();
        setWards(data.wards);
    };

    const selectWard = (e) => {
        const code = e.target.value;
        const w = wards.find(x => x.code == code);

        setNewAddr({
            ...newAddr,
            PhuongXa: w?.name || ""
        });
    };

    const handleAddAddress = async () => {
        const { TinhThanh, QuanHuyen, PhuongXa, DiaChiCuThe } = newAddr;

        if (!TinhThanh || !QuanHuyen || !PhuongXa || !DiaChiCuThe) {
            toast.error("Vui lòng nhập đủ thông tin");
            return;
        }

        const form = new FormData();
        form.append("TinhThanh", TinhThanh);
        form.append("QuanHuyen", QuanHuyen);
        form.append("PhuongXa", PhuongXa);
        form.append("DiaChiCuThe", DiaChiCuThe);

        const res = await addressApi.create(form);
        setAddresses([...addresses, res.data.address]);

        setShowForm(false);
        setNewAddr({ TinhThanh: "", QuanHuyen: "", PhuongXa: "", DiaChiCuThe: "" });

        toast.success("Đã thêm địa chỉ");
    };

    const subtotal = cart.items.reduce((sum, i) => sum + i.DonGiaMua * i.SoLuongChonMua, 0);
    const shippingFee = subtotal <500000 ? 35000 : 0;
    const total = subtotal + shippingFee;

    const placeOrder = async () => {
        try {
            const finalTinhThanh = selectedAddress ? selectedAddress.TinhThanh : newAddr.TinhThanh;
            const finalQuanHuyen = selectedAddress ? selectedAddress.QuanHuyen : newAddr.QuanHuyen;
            const finalPhuongXa = selectedAddress ? selectedAddress.PhuongXa : newAddr.PhuongXa;

            const res = await orderApi.create({ HoTen, SoDT, DiaChi, MaPTTT, finalTinhThanh, finalQuanHuyen, finalPhuongXa });

            if (MaPTTT == 2) {
                window.location.href = res.data.payUrl;
            } else {
                toast.success("Đặt hàng thành công");
                localStorage.setItem("cartCount", 0);
                window.dispatchEvent(new Event("storage"));
                navigate("/account");
            }
        } catch {
            toast.error("Vui lòng nhập đủ thông tin");
        }
    };

    if (loading) return <div className="text-center py-5"><h4>Đang tải...</h4></div>;

    return (
        <main className="container">

            <div className="account-title">
                <h1>Thanh toán</h1>
                <p>Thông tin đơn đặt hàng của bạn</p>
                <div className="underline"></div>
            </div>

            <div className="row mb-5">
                <div className="col-md-7">

                    <div className="checkout-box mb-4">
                        <p className="text-center fw-bold">Thông tin giao hàng</p>

                        <label>Họ tên người nhận</label>
                        <input
                            className="form-control mb-3"
                            value={HoTen}
                            onChange={e => setHoTen(e.target.value)}
                        />

                        <label>Số điện thoại</label>
                        <input
                            className="form-control mb-3"
                            value={SoDT}
                            onChange={e => setSoDT(e.target.value)}
                        />

                        <label>Chọn địa chỉ</label>
                        <div className="address-select-box mb-3">

                            {addresses.map(a => (
                                <label className="address-radio" key={a.MaDC}>
                                    <input
                                        type="radio"
                                        checked={selectedAddress?.MaDC === a.MaDC}
                                        onChange={() => selectAddr(a)}
                                    />
                                    <div>
                                        <b>{a.DiaChiCuThe}</b>
                                        <div>{a.PhuongXa}, {a.QuanHuyen}, {a.TinhThanh}</div>
                                    </div>
                                </label>
                            ))}
                            <br />
                            <button
                                className="btn-add-address mt-2"
                                onClick={() => setShowForm(!showForm)}
                            >
                                {showForm ? "Đóng" : "+ Thêm địa chỉ mới"}
                            </button>

                            {showForm && (
                                <div className="new-address-form mt-2">

                                    <select onChange={selectProvince}>
                                        <option value="">Tỉnh/Thành phố</option>
                                        {provinces.map(p => (
                                            <option key={p.code} value={p.code}>{p.name}</option>
                                        ))}
                                    </select>

                                    <select onChange={selectDistrict} disabled={!newAddr.TinhThanh}>
                                        <option value="">Quận/Huyện</option>
                                        {districts.map(d => (
                                            <option key={d.code} value={d.code}>{d.name}</option>
                                        ))}
                                    </select>

                                    <select onChange={selectWard} disabled={!newAddr.QuanHuyen}>
                                        <option value="">Phường/Xã</option>
                                        {wards.map(w => (
                                            <option key={w.code} value={w.code}>{w.name}</option>
                                        ))}
                                    </select>

                                    <input
                                        type="text"
                                        placeholder="Số nhà, đường..."
                                        value={newAddr.DiaChiCuThe}
                                        onChange={e => setNewAddr({ ...newAddr, DiaChiCuThe: e.target.value })}
                                    />

                                    <button className="btn-save" onClick={handleAddAddress}>Lưu</button>
                                </div>
                            )}
                        </div>

                        <textarea
                            className="form-control mb-3"
                            rows={3}
                            value={DiaChi}
                            onChange={e => setDiaChi(e.target.value)}
                            placeholder="Số nhà, đường..."
                        />

                        <label>Phương thức thanh toán</label>
                        <select
                            className="form-control"
                            value={MaPTTT}
                            onChange={e => setMaPTTT(Number(e.target.value))}
                        >
                            <option value={1}>COD – Thanh toán khi nhận hàng</option>
                            <option value={2}>Chuyển khoản ngân hàng</option>
                        </select>
                    </div>

                    <div className="checkout-summary">
                        <div className="summary-line">
                            <span>Tạm tính:</span>
                            <b>{formatCurrency(subtotal)}</b>
                        </div>

                        <div className="summary-line">
                            <span>Phí vận chuyển:</span>
                            <b>{formatCurrency(shippingFee)}</b>
                        </div>
                        {shippingFee > 0 && (
                            <div className="shipping-promo-box">
                                <div className="shipping-promo-icon">
                                    <i className="fas fa-truck"></i>
                                </div>
                                <div className="shipping-promo-text">
                                    <p className="shipping-promo-title">Ưu đãi phí vận chuyển</p>
                                    <p className="shipping-promo-desc">
                                        Miễn phí vận chuyển cho đơn hàng từ <b>500.000đ</b> trở lên.
                                        Bạn chỉ cần mua thêm một chút nữa để được <b>FREE SHIP</b>!
                                    </p>
                                </div>
                            </div>
                        )}
                        <hr />

                        <div className="summary-total">
                            <span>Tổng cộng:</span>
                            <b>{formatCurrency(total)}</b>
                        </div>

                        <button className="checkout-btn mt-3" onClick={placeOrder}>
                            ĐẶT HÀNG
                        </button>

                        <Link to="/cart" className="continue">Quay lại giỏ hàng</Link>
                    </div>

                </div>

                <div className="col-md-5">
                    <div className="checkout-box">
                        <p className="text-center fw-bold">Danh sách sản phẩm</p>
                        <hr />

                        {cart.items.map(item => {
                            const sp = item.SanPhamSizeMau?.SanPham;
                            const mau = item.SanPhamSizeMau?.Mau?.TenMau;
                            const size = item.SanPhamSizeMau?.KichCo?.TenKichCo;
                            const img = `http://127.0.0.1:3001/uploads/${sp?.Mau}`;

                            return (
                                <div className="checkout-item" key={item.MaSSM}>
                                    <img src={img} alt={sp?.TenSP} />
                                    <div className="info">
                                        <h5>{sp?.TenSP}</h5>
                                        <p>{size} / {mau}</p>
                                        <p className="text-danger fw-bold">{formatCurrency(item.DonGiaMua)}</p>
                                        <span>Số lượng: {item.SoLuongChonMua}</span>
                                    </div>
                                    <div className="price">
                                        {formatCurrency(item.DonGiaMua * item.SoLuongChonMua)}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>

        </main>
    );
}
