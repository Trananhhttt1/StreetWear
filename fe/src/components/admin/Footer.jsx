import { Layout } from "antd";

const { Footer } = Layout;

export default function AdminFooter() {
    return (
        <Footer
            style={{
                textAlign: "center",
                background: "#fff",
                padding: "16px 0",
                boxShadow: "0 -1px 4px rgba(0,0,0,0.1)",
                fontSize: 14,
                color: "#888",
            }}
        >
            © {new Date().getFullYear()} H2T STORE | Admin Dashboard
        </Footer>
    );
}
