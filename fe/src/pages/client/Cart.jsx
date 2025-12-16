import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { cartApi } from "../../api/cartApi";
import { formatCurrency } from "../../utils/formatCurrency";
import { toast } from "react-toastify";
import "./css/Cart.css";

export default function Cart() {
    const [cart, setCart] = useState({ items: [] });
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    // ==========================
    // LOAD CART
    // ==========================
    useEffect(() => {
        async function loadCart() {
            setLoading(true);

            // --- KHÔNG ĐĂNG NHẬP → LẤY LOCALSTORAGE ---
            if (!token) {
                const guest = JSON.parse(localStorage.getItem("guestCart") || "[]");

                const cartData = {
                    items: guest.map(i => ({
                        MaSSM: i.MaSSM,
                        SoLuongChonMua: i.SoLuongChonMua,
                        DonGiaMua: i.DonGiaMua,
                        SanPhamSizeMau: i.SanPhamSizeMau
                    }))
                };

                setCart(cartData);
                setLoading(false);
                return;
            }

            // --- ĐÃ ĐĂNG NHẬP → LẤY API ---
            try {
                const res = await cartApi.getAll();
                setCart(res.data);
            } catch (err) {
                toast.error("Không thể tải giỏ hàng");
            }

            setLoading(false);
        }

        loadCart();
        window.scrollTo(0, 0);
        document.title = "Giỏ hàng của bạn";
    }, [token]);

    // ==========================
    // THAY ĐỔI SỐ LƯỢNG
    // ==========================
    const handleChangeQuantity = async (maSSM, delta) => {
        const item = cart.items.find(i => i.MaSSM === maSSM);
        if (!item) return;

        const newQty = Math.max(1, item.SoLuongChonMua + delta);

        // --- CHƯA LOGIN → UPDATE LOCALSTORAGE ---
        if (!token) {
            const guest = JSON.parse(localStorage.getItem("guestCart") || "[]");
            const updated = guest.map(i =>
                i.MaSSM === maSSM ? { ...i, SoLuongChonMua: newQty } : i
            );

            localStorage.setItem("guestCart", JSON.stringify(updated));
            setCart({ items: updated });
            return;
        }

        // --- ĐÃ LOGIN → GỌI API ---
        const oldQty = item.SoLuongChonMua;

        try {
            await cartApi.updateQuantity(maSSM, newQty);

            const updated = cart.items.map(i =>
                i.MaSSM === maSSM ? { ...i, SoLuongChonMua: newQty } : i
            );

            setCart({ ...cart, items: updated });
        } catch {
            toast.error("Không đủ số lượng");
        }
    };

    // ==========================
    // XÓA SẢN PHẨM
    // ==========================
    const handleRemove = async (maSSM) => {

        // --- CHƯA LOGIN ---
        if (!token) {
            let guest = JSON.parse(localStorage.getItem("guestCart") || "[]");
            guest = guest.filter(i => i.MaSSM !== maSSM);

            localStorage.setItem("guestCart", JSON.stringify(guest));
            setCart({ items: guest });

            localStorage.setItem("cartCount", guest.length);
            window.dispatchEvent(new Event("storage"));
            return;
        }

        // --- LOGIN ---
        const newItems = cart.items.filter(i => i.MaSSM !== maSSM);
        setCart({ ...cart, items: newItems });

        try {
            await cartApi.remove(maSSM);

            localStorage.setItem("cartCount", newItems.length);
            window.dispatchEvent(new Event("storage"));
        } catch {
            toast.error("Không thể xóa sản phẩm");
        }
    };

    const subtotal = cart.items.reduce(
        (sum, i) => sum + Number(i.DonGiaMua) * i.SoLuongChonMua,
        0
    );

    if (loading)
        return (
            <div className="text-center" style={{ padding: "60px" }}>
                <h4>Đang tải giỏ hàng...</h4>
            </div>
        );

    return (
        <main className="cart-page">
            <div className="account-title" style={{ marginBottom: 20 }}>
                <h1>Giỏ hàng của bạn</h1>
                <p>Có {cart.items.length} sản phẩm trong giỏ hàng</p>
                <div className="underline"></div>
            </div>

            <div className="container cart-container">
                {cart.items.length > 0 ? (
                    <div className="cart-content">
                        <div className="cart-left">
                            {cart.items.map((item) => {
                                const sp = item.SanPhamSizeMau?.SanPham;
                                const mau = item.SanPhamSizeMau?.Mau?.TenMau;
                                const size = item.SanPhamSizeMau?.KichCo?.TenKichCo;
                                const img = `http://127.0.0.1:3001/uploads/${sp?.Mau || "no-image.png"}`;

                                // Giá hiển thị: ưu tiên giá mua (đã khuyến mãi nếu có),
                                // nếu có giá gốc lớn hơn thì hiển thị kèm giá gạch ngang
                                const finalPrice = Number(item.DonGiaMua || 0);
                                const originalPrice = Number(sp?.GiaGoc || finalPrice);

                                return (
                                    <div className="cart-item" key={item.MaSSM}>
                                        <div className="cart-item-left">
                                            <img src={img} alt={sp?.TenSP} />
                                            <div className="info">
                                                <h4>{sp?.TenSP}</h4>
                                                <p>
                                                    <span style={{ fontWeight: 600, color: "#d0021b" }}>
                                                        {formatCurrency(finalPrice)}
                                                    </span>
                                                    {originalPrice > finalPrice && (
                                                        <span
                                                            style={{
                                                                marginLeft: 8,
                                                                textDecoration: "line-through",
                                                                color: "#888",
                                                                fontSize: 14
                                                            }}
                                                        >
                                                            {formatCurrency(originalPrice)}
                                                        </span>
                                                    )}
                                                </p>
                                                <span>{size} / {mau}</span>
                                            </div>
                                        </div>

                                        <div className="cart-item-right">
                                            <div className="quantity">
                                                <button onClick={() => handleChangeQuantity(item.MaSSM, -1)}>-</button>
                                                <input readOnly value={item.SoLuongChonMua} />
                                                <button onClick={() => handleChangeQuantity(item.MaSSM, 1)}>+</button>
                                            </div>
                                            <p className="total">
                                                {formatCurrency(item.DonGiaMua * item.SoLuongChonMua)}
                                            </p>
                                            <button className="remove" onClick={() => handleRemove(item.MaSSM)}>×</button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="cart-summary">
                            <h3>Thông tin đơn hàng</h3>
                            <div className="summary-line">
                                <span>Tổng tiền:</span>
                                <b>{formatCurrency(subtotal)}</b>
                            </div>
                            <button className="checkout-btn" onClick={() => navigate("/checkout")}>
                                THANH TOÁN
                            </button>
                            <Link to="/" className="continue">
                                Tiếp tục mua hàng
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div className="text-center">
                        <Link className="btn-more" to="/">Tiếp tục mua sắm</Link>
                    </div>
                )}
            </div>
        </main>
    );
}
