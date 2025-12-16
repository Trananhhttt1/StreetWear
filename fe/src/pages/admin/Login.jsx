import { useEffect } from "react";
import { Form, Input, Button, Card, message } from "antd";
import { useNavigate } from "react-router-dom";
import authApi from "../../api/admin/authApi";
import { toast } from "react-toastify";

export default function Login() {
    const navigate = useNavigate();

    // ✅ Nếu đã có token thì không cho vào trang login nữa
    useEffect(() => {
        const token = localStorage.getItem("token");
        const nhanVien = localStorage.getItem("nhanVien");
        if (token && nhanVien) {
            navigate("/admin", { replace: true });
        }
    }, [navigate]);

    const onFinish = async (values) => {
        try {
            console.log("Success:", values);
            const res = await authApi.login(values);
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("nhanVien", JSON.stringify(res.data.nhanVien));
            message.success("Đăng nhập thành công");
            navigate("/admin", { replace: true });
        } catch (err) {
            toast.error(err.response?.data?.message || "Đăng nhập thất bại");
        }
    };

    return (
        <div
            style={{
                height: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <Card
                title="Đăng nhập hệ thống quản trị"
                style={{
                    width: 350,
                    borderRadius: 6,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                }}
            >
                <Form onFinish={onFinish} layout="vertical">
                    <Form.Item
                        label="Email"
                        name="Email"
                        rules={[{ required: true, message: "Nhập email!" }]}
                    >
                        <Input placeholder="Nhập email" />
                    </Form.Item>

                    <Form.Item
                        label="Mật khẩu"
                        name="MatKhau"
                        rules={[{ required: true, message: "Nhập mật khẩu!" }]}
                    >
                        <Input.Password placeholder="Nhập mật khẩu" />
                    </Form.Item>

                    <Button type="primary" htmlType="submit" block>
                        Đăng nhập
                    </Button>
                </Form>
            </Card>
        </div>
    );
}
