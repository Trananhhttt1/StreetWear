import { Layout, Menu } from "antd";
import {
    DashboardOutlined,
    AppstoreOutlined,
    TagsOutlined,
    BgColorsOutlined,
    FormatPainterOutlined,
    ClusterOutlined,
    StarOutlined,
    UserOutlined,
    PictureOutlined,
    GiftOutlined,
    FileTextOutlined,
    ShoppingCartOutlined,
    LogoutOutlined,
} from "@ant-design/icons";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import logo from "../../assets/logonew3.png";

const { Sider } = Layout;

export default function Sidebar() {
    const location = useLocation();
    const navigate = useNavigate();
    const [collapsed, setCollapsed] = useState(false);

    const handleLogout = () => {
        localStorage.clear();
        navigate("/admin/login");
    };

    const items = [
        { key: "/admin", icon: <DashboardOutlined />, label: <Link to="/admin">Dashboard</Link> },
        { key: "/admin/categories", icon: <TagsOutlined />, label: <Link to="/admin/categories">Danh mục</Link> },
        { key: "/admin/products", icon: <AppstoreOutlined />, label: <Link to="/admin/products">Sản phẩm</Link> },
        { key: "/admin/colors", icon: <BgColorsOutlined />, label: <Link to="/admin/colors">Màu sắc</Link> },
        { key: "/admin/sizes", icon: <FormatPainterOutlined />, label: <Link to="/admin/sizes">Kích cỡ</Link> },
        { key: "/admin/product-variants", icon: <ClusterOutlined />, label: <Link to="/admin/product-variants">Biến thể</Link> },
        { key: "/admin/reviews", icon: <StarOutlined />, label: <Link to="/admin/reviews">Đánh giá</Link> },
        { key: "/admin/customers", icon: <UserOutlined />, label: <Link to="/admin/customers">Khách hàng</Link> },
        { key: "/admin/images", icon: <PictureOutlined />, label: <Link to="/admin/images">Hình ảnh</Link> },
        { key: "/admin/promotions", icon: <GiftOutlined />, label: <Link to="/admin/promotions">Khuyến mãi</Link> },
        { key: "/admin/promotion-details", icon: <FileTextOutlined />, label: <Link to="/admin/promotion-details">Chi tiết KM</Link> },
        { key: "/admin/orders", icon: <ShoppingCartOutlined />, label: <Link to="/admin/orders">Đơn hàng</Link> },
    ];

    return (
        <Sider
            breakpoint="lg"
            collapsedWidth="80"
            collapsible
            collapsed={collapsed}
            onCollapse={setCollapsed}
            trigger={null}
            width={240}
            style={{
                background: "#001529",
                position: "sticky",
                left: 0,
                top: 0,
                height: "100vh",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transition: "all 0.3s ease",
            }}
        >
            {/* Logo */}
            <div
                style={{
                    height: 64,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: collapsed ? "center" : "flex-start",
                    paddingLeft: collapsed ? 0 : 16,
                    gap: 10,
                    color: "#fff",
                    fontWeight: 600,
                    fontSize: 18,
                }}
            >
                <img
                    src={logo}
                    alt="Logo"
                    style={{
                        height: 32,
                        borderRadius: 6,
                    }}
                />
                {!collapsed && <span>STREETWEAR</span>}
            </div>

            {/* Menu */}
            <Menu
                theme="dark"
                mode="inline"
                selectedKeys={[location.pathname]}
                items={items}
                style={{ fontSize: 15, flex: 1 }}
            />

            {/* Logout */}
            <div
                onClick={handleLogout}
                style={{
                    color: "#fff",
                    opacity: 0.85,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: collapsed ? "center" : "flex-start",
                    padding: "16px 24px",
                    borderTop: "1px solid rgba(255,255,255,0.1)",
                }}
            >
                <LogoutOutlined style={{ marginRight: collapsed ? 0 : 8 }} />
                {!collapsed && <span>Đăng xuất</span>}
            </div>
        </Sider>
    );
}
