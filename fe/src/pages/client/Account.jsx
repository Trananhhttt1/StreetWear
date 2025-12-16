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
                            <li className="active">Thông tin tài khoản</li>
                            <li><Link to={'/list-orders'}>Đơn hàng của bạn</Link></li>
                            <li><Link to={'/address'}>Danh sách địa chỉ</Link></li>
                            <li onClick={handleLogout}>
                                Đăng xuất
                            </li>
                        </ul>
                    </div>

                    {/* Thông tin phải */}
                    <div className="account-content">
                        <h3>THÔNG TIN TÀI KHOẢN</h3>
                        <div className="account-info-box">
                            <p className="fw-bold">
                                {profile.Ho?.trim() || ""} {profile.Ten?.trim() || ""}
                            </p>
                            <p>{profile.Email}</p>
                            <p>{profile.SoDienThoai}</p>
                            <Link to="/address" className="link">
                                Xem địa chỉ
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
