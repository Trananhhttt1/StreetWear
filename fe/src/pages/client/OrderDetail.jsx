import { useEffect, useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { orderApi } from "../../api/orderApi";
import { formatCurrency } from "../../utils/formatCurrency";
import { toast } from "react-toastify";
import "./css/OrderDetail.css";

export default function OrderDetail() {
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [details, setDetails] = useState([]);
    const [loading, setLoading] = useState(true);
    const token = localStorage.getItem("token");

    useEffect(() => {
        async function loadOrder() {
            if (!token) {
                setLoading(false);
                return;
            }
            try {
                setLoading(true);
                const res = await orderApi.getDetail(id);
                setOrder(res.data.donHang);
                setDetails(res.data.chiTiet || []);
            } catch (err) {
                console.error("Lỗi tải chi tiết đơn hàng:", err);
                toast.error("Không thể tải chi tiết đơn hàng");
            } finally {
                setLoading(false);
            }
        }
        loadOrder();
        window.scrollTo(0, 0);
        window.document.title = `Chi tiết đơn hàng #${id}`;
    }, [id, token]);

    if (!token && !loading) return <Navigate to="/auth" />;

    if (loading)
        return (
            <div className="text-center py-5">
                <h4>Đang tải chi tiết đơn hàng...</h4>
            </div>
        );

    if (!order)
        return (
            <div className="text-center py-5">
                <h5>Không tìm thấy thông tin đơn hàng</h5>
                <Link to="/account" className="btn-back">
                    Quay lại tài khoản
                </Link>
            </div>
        );

    const subtotal =
        details.reduce(
            (sum, i) => sum + Number(i.DonGiaMua) * i.SoLuongMua,
            0
        ) || 0;

    return (
        <main className="order-detail-page">
            <div className="container">
                <div className="account-title" style={{ marginTop: 0 }}>
                    <h1>Đơn hàng #{order.MaDH}</h1>
                    <p>Chi tiết đơn hàng của bạn</p>
                    <div className="underline"></div>
                </div>

                {details.length > 0 ? (
                    <div className="order-layout">
                        {/* Cột trái: sản phẩm */}
                        <div className="order-products">
                            <table className="order-table">
                                <thead>
                                    <tr>
                                        <th>Sản phẩm</th>
                                        <th>Giá</th>
                                        <th>Số lượng</th>
                                        <th>Tổng</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {details.map((item) => {
                                        const sp = item.SanPhamSizeMau?.SanPham;
                                        const mau = item.SanPhamSizeMau?.Mau?.TenMau;
                                        const size = item.SanPhamSizeMau?.KichCo?.TenKichCo;
                                        const img = `http://127.0.0.1:3001/uploads/${sp?.Mau || "no-image.png"}`;
                                        return (
                                            <tr key={item.MaSSM}>
                                                <td>
                                                    <div className="prod-info">
                                                        <img src={img} alt={sp?.TenSP} />
                                                        <div>
                                                            <p className="prod-name">{sp?.TenSP}</p>
                                                            <span className="prod-attr">
                                                                {size} / {mau}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>{formatCurrency(item.DonGiaMua)}</td>
                                                <td>{item.SoLuongMua}</td>
                                                <td>
                                                    {formatCurrency(
                                                        Number(item.DonGiaMua) * item.SoLuongMua
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        {/* Cột phải: thông tin đơn hàng */}
                        <div className="order-summary">
                            <h3>Thông tin đơn hàng</h3>
                            <ul>
                                <li>
                                    <span>Trạng thái:</span>
                                    <b>{order.TrangThai}</b>
                                </li>
                                <li>
                                    <span>Ngày đặt:</span>
                                    <b>{new Date(order.NgayDat).toLocaleDateString("vi-VN")}</b>
                                </li>
                                <li>
                                    <span>Người nhận:</span>
                                    <b>
                                        {order.HoTenNguoiNhan} <br /> {order.SoDTNguoiNhan}
                                    </b>
                                </li>
                                <li>
                                    <span>Địa chỉ:</span>
                                    <b>{order.DiaChiNhanHang}</b>
                                </li>
                                <li>
                                    <span>Phí vận chuyển:</span>
                                    <b>{formatCurrency(order.TongTien - subtotal)}</b>
                                </li>
                                <li className="total">
                                    <span>Thành tiền:</span>
                                    <b className="price">{formatCurrency(order.TongTien || subtotal)}</b>
                                </li>
                            </ul>
                            <Link to="/account" className="btn-back">
                                Quay lại tài khoản
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div className="text-center">
                        <h5>Không có sản phẩm trong đơn hàng này.</h5>
                        <Link to="/account" className="btn-back">
                            Quay lại tài khoản
                        </Link>
                    </div>
                )}
            </div>
        </main>
    );
}
