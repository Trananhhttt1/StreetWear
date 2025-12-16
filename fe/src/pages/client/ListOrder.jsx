import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { authApi } from "../../api/authApi";
import { orderApi } from "../../api/orderApi";
import "./css/Account.css";

export default function Account() {
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const token = localStorage.getItem("token");

    useEffect(() => {
        if (!token) {
            navigate("/");
            return;
        }

        async function loadData() {
            try {
                setLoading(true);
                const [resProfile, resOrders] = await Promise.all([
                    authApi.getProfile(),
                    orderApi.getAll(),
                ]);
                setProfile(resProfile.data.khachHang);
                setOrders(resOrders.data.orders || []);
            } catch {
                toast.error("Không thể tải thông tin tài khoản");
            } finally {
                setLoading(false);
            }
        }
        loadData();
        window.scrollTo(0, 0);
        window.document.title = "Tài khoản của bạn";
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        toast.info("Đã đăng xuất");
        navigate("/auth");
    };

    if (loading)
        return (
            <div className="text-center py-5">
                <h4>Đang tải thông tin...</h4>
            </div>
        );

    if (!profile)
        return (
            <div className="text-center py-5">
                <h4>Không tìm thấy tài khoản</h4>
            </div>
        );

    return (
        <main className="account-page">
            <div className="container">
                <div className="account-title">
                    <h1>Tài khoản của bạn</h1>
                    <p>Thông tin chung cho tài khoản của bạn</p>
                    <div className="underline"></div>
                </div>

                <div className="account-layout">
                    {/* Sidebar trái */}
                    <div className="account-sidebar">
                        <h3>TÀI KHOẢN</h3>
                        <ul>
                            <li><Link to={'/account'}>Thông tin tài khoản</Link></li>
                            <li className="active">Đơn hàng của bạn</li>
                            <li><Link to={'/address'}>Danh sách địa chỉ</Link></li>
                            <li onClick={handleLogout}>
                                Đăng xuất
                            </li>
                        </ul>
                    </div>

                    {/* Thông tin phải */}
                    <div className="account-content">
                        <h3>THÔNG TIN ORDERS</h3>
                        <div className="order-section">
                            {orders.length === 0 ? (
                                <div className="no-order">
                                    Bạn chưa đặt mua sản phẩm.
                                </div>
                            ) : (
                                <table className="table table-bordered">
                                    <thead>
                                        <tr>
                                            <th>Mã đơn</th>
                                            <th>Ngày đặt</th>
                                            <th>Tổng tiền</th>
                                            <th>Trạng thái</th>
                                            <th className="text-center">Hành Động</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {orders.map((o) => (
                                            <tr key={o.MaDH}>
                                                <td>{o.MaDH}</td>
                                                <td>
                                                    {new Date(o.NgayDat).toLocaleDateString("vi-VN")}
                                                </td>
                                                <td>{Number(o.TongTien).toLocaleString()} ₫</td>
                                                <td>{o.TrangThai}</td>
                                                <td>
                                                    <div className="see-more" style={{ margin: 0, padding: 0}}>
                                                        <Link className="btn-more" to={`/order/${o.MaDH}`} data-discover="true">Xem Chi Tiết</Link>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
