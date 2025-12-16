import { Layout, Avatar, Dropdown, Menu } from "antd";
import { UserOutlined, LogoutOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const { Header } = Layout;

export default function AdminHeader() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.clear();
        navigate("/admin/login");
    };

    const menu = (
        <Menu
            items={[
                {
                    key: "logout",
                    icon: <LogoutOutlined />,
                    label: "Đăng xuất",
                    onClick: handleLogout,
                },
            ]}
        />
    );

    const user = JSON.parse(localStorage.getItem("user")) || {};

    return (
        <Header
            style={{
                background: "#fff",
                padding: "0 24px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
                position: "sticky",
                top: 0,
                zIndex: 100,
            }}
        >
            <h2 style={{ margin: 0, fontWeight: 600, color: "#1890ff" }}></h2>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ color: "#555", fontWeight: 500 }}>{user.name || "Admin"}</span>
                <Dropdown overlay={menu} placement="bottomRight">
                    <Avatar style={{ backgroundColor: "#1890ff" }} icon={<UserOutlined />} />
                </Dropdown>
            </div>
        </Header>
    );
}
