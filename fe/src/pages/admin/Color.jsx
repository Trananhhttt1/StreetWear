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
    Upload,
} from "antd";
import {
    PlusOutlined,
    EditOutlined,
    DeleteOutlined,
    SearchOutlined,
    UploadOutlined,
} from "@ant-design/icons";
import { colorApi } from "../../api/admin/colorApi";

export default function Color() {
    const [colors, setColors] = useState([]);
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

    // === GỌI API DANH SÁCH MÀU ===
    const fetchColors = async (page = 1, limit = pagination.pageSize, searchValue = search) => {
        try {
            setLoading(true);
            const res = await colorApi.getList(page, limit, searchValue);
            setColors(res.data.data || []);
            const { total, page: current, limit: pageSize } = res.data.pagination;
            setPagination({ current, pageSize, total });
        } catch (err) {
            console.error(err);
            message.error("Không thể tải danh sách màu");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchColors();
    }, [search]);

    // === GÁN GIÁ TRỊ FORM KHI EDIT ===
    useEffect(() => {
        if (open && editing) {
            form.setFieldsValue({
                TenMau: editing.TenMau,
            });
        } else {
            form.resetFields();
        }
    }, [open, editing, form]);

    // === THÊM / SỬA ===
    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            const formData = {
                ...values,
                HinhAnh: values.HinhAnh?.[0]?.originFileObj || null,
            };

            if (editing) {
                await colorApi.update(editing.MaMau, formData);
                message.success("Cập nhật màu thành công");
            } else {
                await colorApi.create(formData);
                message.success("Thêm màu mới thành công");
            }

            setOpen(false);
            setEditing(null);
            form.resetFields();
            fetchColors(pagination.current);
        } catch (err) {
            console.error(err?.response?.data || err);
            message.error(err?.response?.data?.message || "Lỗi khi lưu màu");
        }
    };

    // === XOÁ ===
    const handleDelete = async (id) => {
        try {
            await colorApi.delete(id);
            message.success("Đã xoá màu");
            fetchColors(pagination.current);
        } catch {
            message.error("Không thể xoá màu");
        }
    };

    // === PHÂN TRANG ===
    const handleTableChange = (pager) => {
        fetchColors(pager.current, pager.pageSize);
    };

    // === CỘT BẢNG ===
    const columns = [
        { title: "Mã màu", dataIndex: "MaMau", key: "MaMau", width: 100, align: "center" },
        {
            title: "Ảnh",
            dataIndex: "HinhAnh",
            key: "HinhAnh",
            align: "center",
            width: 150,
            render: (v) =>
                v ? (
                    <img
                        src={`http://127.0.0.1:3001/uploads/${v}`}
                        alt="ảnh màu"
                        style={{ width: 80, height: 80, objectFit: "cover", borderRadius: 6 }}
                    />
                ) : (
                    <span style={{ color: "#aaa" }}>Chưa có</span>
                ),
        },
        { title: "Tên màu", dataIndex: "TenMau", key: "TenMau" },
        {
            title: "Ngày tạo",
            dataIndex: "createdAt",
            key: "createdAt",
            render: (v) =>
                new Date(v).toLocaleDateString("vi-VN", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                }),
            width: 130,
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
                        title="Xoá màu này?"
                        onConfirm={() => handleDelete(record.MaMau)}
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
                        placeholder="Tìm theo tên màu..."
                        prefix={<SearchOutlined />}
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            fetchColors(1, pagination.pageSize, e.target.value);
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
                        Thêm màu
                    </Button>
                </Col>
            </Row>

            {/* BẢNG */}
            <Table
                loading={loading}
                columns={columns}
                dataSource={colors}
                rowKey="MaMau"
                bordered
                pagination={{
                    current: pagination.current,
                    pageSize: pagination.pageSize,
                    total: pagination.total,
                    showSizeChanger: true,
                    showTotal: (t) => `Tổng ${t} màu`,
                }}
                onChange={handleTableChange}
                scroll={{ x: "max-content" }}
            />

            {/* MODAL */}
            <Modal
                title={editing ? "Chỉnh sửa màu" : "Thêm màu mới"}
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
                        name="TenMau"
                        label="Tên màu"
                        rules={[{ required: true, message: "Vui lòng nhập tên màu" }]}
                    >
                        <Input placeholder="Nhập tên màu" />
                    </Form.Item>

                    <Form.Item
                        name="HinhAnh"
                        label="Ảnh màu"
                        valuePropName="fileList"
                        getValueFromEvent={(e) => (Array.isArray(e) ? e : e && e.fileList)}
                        rules={[{ required: !editing, message: "Vui lòng chọn ảnh" }]}
                    >
                        <Upload
                            name="HinhAnh"
                            listType="picture"
                            maxCount={1}
                            beforeUpload={() => false}
                        >
                            <Button icon={<UploadOutlined />}>Chọn ảnh</Button>
                        </Upload>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}
