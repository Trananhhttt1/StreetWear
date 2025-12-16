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
} from "antd";
import {
    PlusOutlined,
    EditOutlined,
    DeleteOutlined,
    SearchOutlined,
} from "@ant-design/icons";
import { sizeApi } from "../../api/admin/sizeApi";

export default function Size() {
    const [sizes, setSizes] = useState([]);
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

    // === GỌI API DANH SÁCH KÍCH CỠ ===
    const fetchSizes = async (page = 1, limit = pagination.pageSize, searchValue = search) => {
        try {
            setLoading(true);
            const res = await sizeApi.getList(page, limit, searchValue);
            setSizes(res.data.data || []);
            const { total, page: current, limit: pageSize } = res.data.pagination;
            setPagination({ current, pageSize, total });
        } catch (err) {
            console.error(err);
            message.error("Không thể tải danh sách kích cỡ");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSizes();
    }, [search]);

    // === GÁN GIÁ TRỊ FORM KHI EDIT ===
    useEffect(() => {
        if (open && editing) {
            form.setFieldsValue({
                TenKichCo: editing.TenKichCo,
                MoTa: editing.MoTa,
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
                await sizeApi.update(editing.MaKichCo, values);
                message.success("Cập nhật kích cỡ thành công");
            } else {
                await sizeApi.create(values);
                message.success("Thêm kích cỡ mới thành công");
            }
            setOpen(false);
            setEditing(null);
            form.resetFields();
            fetchSizes(pagination.current);
        } catch (err) {
            console.error(err?.response?.data || err);
            message.error(err?.response?.data?.message || "Lỗi khi lưu kích cỡ");
        }
    };

    // === XOÁ ===
    const handleDelete = async (id) => {
        try {
            await sizeApi.delete(id);
            message.success("Đã xoá kích cỡ");
            fetchSizes(pagination.current);
        } catch {
            message.error("Không thể xoá kích cỡ");
        }
    };

    // === PHÂN TRANG ===
    const handleTableChange = (pager) => {
        fetchSizes(pager.current, pager.pageSize);
    };

    // === CỘT BẢNG ===
    const columns = [
        { title: "Mã kích cỡ", dataIndex: "MaKichCo", key: "MaKichCo", width: 100, align: "center" },
        { title: "Tên kích cỡ", dataIndex: "TenKichCo", key: "TenKichCo" },
        { title: "Mô tả", dataIndex: "MoTa", key: "MoTa" },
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
                        title="Xoá kích cỡ này?"
                        onConfirm={() => handleDelete(record.MaKichCo)}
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
                        placeholder="Tìm theo tên kích cỡ..."
                        prefix={<SearchOutlined />}
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            fetchSizes(1, pagination.pageSize, e.target.value);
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
                        Thêm kích cỡ
                    </Button>
                </Col>
            </Row>

            {/* BẢNG */}
            <Table
                loading={loading}
                columns={columns}
                dataSource={sizes}
                rowKey="MaKichCo"
                bordered
                pagination={{
                    current: pagination.current,
                    pageSize: pagination.pageSize,
                    total: pagination.total,
                    showSizeChanger: true,
                    showTotal: (t) => `Tổng ${t} kích cỡ`,
                }}
                onChange={handleTableChange}
                scroll={{ x: "max-content" }}
            />

            {/* MODAL */}
            <Modal
                title={editing ? "Chỉnh sửa kích cỡ" : "Thêm kích cỡ mới"}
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
                        name="TenKichCo"
                        label="Tên kích cỡ"
                        rules={[{ required: true, message: "Vui lòng nhập tên kích cỡ" }]}
                    >
                        <Input placeholder="Nhập tên kích cỡ" />
                    </Form.Item>

                    <Form.Item name="MoTa" label="Mô tả">
                        <Input.TextArea rows={3} placeholder="Nhập mô tả (nếu có)" />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}
