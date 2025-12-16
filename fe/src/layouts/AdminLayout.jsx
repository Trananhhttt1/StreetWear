import { Layout } from "antd";
import AdminHeader from "../components/admin/Header";
import AdminFooter from "../components/admin/Footer";
import Sidebar from "../components/admin/Sidebar";
import { Outlet } from "react-router-dom";

const { Content } = Layout;

export default function AdminLayout() {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sidebar /> {/* Quan trọng */}
      <Layout>
        <AdminHeader />
        <Content style={{ margin: "24px 16px", background: "#fff", padding: 24 }}>
          <Outlet />
        </Content>
        <AdminFooter />
      </Layout>
    </Layout>
  );
}
