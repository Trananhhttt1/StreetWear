import { useEffect, useState } from "react";
import {
    Table,
    Input,
    Button,
    Modal,
    Form,
    Space,
    Popconfirm,
    message,
    Row,
    Col,
    Switch,
    Tag,
} from "antd";
import {
    PlusOutlined,
    EditOutlined,
    DeleteOutlined,
    SearchOutlined,
} from "@ant-design/icons";
import { customerApi } from "../../api/admin/customerApi";

export default function Customer() {
    const [customers, setCustomers] = useState([]);
    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 10,
        total: 0,
    });
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form] = Form.useForm();
    const [search, setSearch] = useState("");

    // === LẤY DANH SÁCH KHÁCH HÀNG ===
    const fetchCustomers = async (page = 1, limit = pagination.pageSize, searchValue = search) => {
        try {
            setLoading(true);
            const res = await customerApi.getList(page, limit, searchValue);
            setCustomers(res.data.data || []);
            const { total, page: current, limit: pageSize } = res.data.pagination;
            setPagination({ current, pageSize, total });
        } catch (err) {
            console.error(err);
            message.error("Không thể tải danh sách khách hàng");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, [search]);

    // === GÁN GIÁ TRỊ FORM KHI EDIT ===
    useEffect(() => {
        if (open && editing) {
            form.setFieldsValue({
                Ho: editing.Ho,
                Ten: editing.Ten,
                GioiTinh: editing.GioiTinh,
                Email: editing.Email,
                SoDienThoai: editing.SoDienThoai,
            });
        } else {
            form.resetFields();
        }
    }, [open, editing, form]);

    // === THÊM / SỬA ===
    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            if (editing) {
                await customerApi.update(editing.MaKH, values);
                message.success("Cập nhật khách hàng thành công");
            } else {
                await customerApi.create(values);
                message.success("Thêm khách hàng mới thành công");
            }
            setOpen(false);
            setEditing(null);
            form.resetFields();
            fetchCustomers(pagination.current);
        } catch (err) {
            console.error(err);
            message.error("Lỗi khi lưu khách hàng");
        }
    };

    // === XOÁ ===
    const handleDelete = async (id) => {
        try {
            await customerApi.delete(id);
            message.success("Đã xoá khách hàng");
            fetchCustomers(pagination.current);
        } catch {
            message.error("Không thể xoá khách hàng");
        }
    };

    // === ĐỔI TRẠNG THÁI ===
    const handleToggleStatus = async (id, checked) => {
        try {
            const TrangThai = checked ? 1 : 0;
            await customerApi.toggleStatus(id, TrangThai);
            setCustomers((prev) =>
                prev.map((c) =>
                    c.MaKH === id ? { ...c, TrangThai } : c
                )
            );
            message.success("Đã cập nhật trạng thái");
        } catch (err) {
            console.error(err);
            message.error("Không thể cập nhật trạng thái");
        }
    };

    // === PHÂN TRANG ===
    const handleTableChange = (pager) => {
        fetchCustomers(pager.current, pager.pageSize);
    };

    // === CỘT ===
    const columns = [
        { title: "Mã KH", dataIndex: "MaKH", key: "MaKH", align: "center", width: 80 },
        {
            title: "Họ tên",
            key: "HoTen",
            render: (r) => `${r.Ho} ${r.Ten}`,
        },
        { title: "Giới tính", dataIndex: "GioiTinh", key: "GioiTinh", width: 100 },
        { title: "Email", dataIndex: "Email", key: "Email", width: 200 },
        { title: "SĐT", dataIndex: "SoDienThoai", key: "SoDienThoai", width: 130 },
        {
            title: "Trạng thái",
            dataIndex: "TrangThai",
            key: "TrangThai",
            align: "center",
            width: 120,
            render: (v, record) => {
                // chuẩn hóa mọi kiểu boolean, tinyint, hoặc string
                const checked = v === 1 || v === true || v === "1";
                return (
                    <Switch
                        checked={checked}
                        onChange={(checked) => handleToggleStatus(record.MaKH, checked)}
                        checkedChildren="Bật"
                        unCheckedChildren="Tắt"
                    />
                );
            },
        },
        {
            title: "Ngày tạo",
            dataIndex: "createdAt",
            key: "createdAt",
            width: 130,
            render: (v) =>
                new Date(v).toLocaleDateString("vi-VN", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                }),
        },
        {
            title: "Hành động",
            key: "action",
            align: "center",
            width: 130,
            render: (_, record) => (
                <Space>
                    <Button
                        type="link"
                        icon={<EditOutlined />}
                        onClick={() => {
                            setEditing(record);
                            setOpen(true);
                        }}
                    />
                    <Popconfirm
                        title="Xoá khách hàng này?"
                        onConfirm={() => handleDelete(record.MaKH)}
                    >
                        <Button danger type="link" icon={<DeleteOutlined />} />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div>
            {/* THANH CÔNG CỤ */}
            <Row gutter={[8, 8]} style={{ marginBottom: 16 }}>
                <Col xs={24} sm={12} md={8} lg={6}>
                    <Input
                        placeholder="Tìm theo tên, email, SĐT..."
                        prefix={<SearchOutlined />}
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            fetchCustomers(1, pagination.pageSize, e.target.value);
                        }}
                        allowClear
                    />
                </Col>
                <Col xs={24} sm={12} md={8} lg={4}>
                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={() => {
                            setEditing(null);
                            setOpen(true);
                        }}
                        block
                    >
                        Thêm khách hàng
                    </Button>
                </Col>
            </Row>

            {/* BẢNG */}
            <Table
                loading={loading}
                columns={columns}
                dataSource={customers}
                rowKey="MaKH"
                bordered
                pagination={{
                    current: pagination.current,
                    pageSize: pagination.pageSize,
                    total: pagination.total,
                    showSizeChanger: true,
                    showTotal: (t) => `Tổng ${t} khách hàng`,
                }}
                onChange={handleTableChange}
                scroll={{ x: "max-content" }}
            />

            {/* MODAL THÊM/SỬA */}
            <Modal
                title={editing ? "Chỉnh sửa khách hàng" : "Thêm khách hàng mới"}
                open={open}
                onCancel={() => {
                    setOpen(false);
                    setEditing(null);
                    form.resetFields();
                }}
                onOk={handleSubmit}
                okText="Lưu"
                cancelText="Hủy"
                destroyOnHide
            >
                <Form layout="vertical" form={form}>
                    <Form.Item
                        name="Ho"
                        label="Họ"
                        rules={[{ required: true, message: "Vui lòng nhập họ" }]}
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item
                        name="Ten"
                        label="Tên"
                        rules={[{ required: true, message: "Vui lòng nhập tên" }]}
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item name="GioiTinh" label="Giới tính">
                        <Input placeholder="Nam / Nữ" />
                    </Form.Item>
                    <Form.Item
                        name="Email"
                        label="Email"
                        rules={[{ type: "email", message: "Email không hợp lệ" }]}
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item name="SoDienThoai" label="Số điện thoại">
                        <Input />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}
