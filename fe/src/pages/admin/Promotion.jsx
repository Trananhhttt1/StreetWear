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
    InputNumber,
    DatePicker,
} from "antd";
import {
    PlusOutlined,
    EditOutlined,
    DeleteOutlined,
    SearchOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import { promotionApi } from "../../api/admin/promotionApi";

export default function Promotion() {
    const [promotions, setPromotions] = useState([]);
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

    // === GỌI API DANH SÁCH KHUYẾN MÃI ===
    const fetchPromotions = async (page = 1, limit = pagination.pageSize, searchValue = search) => {
        try {
            setLoading(true);
            const res = await promotionApi.getList(page, limit, searchValue);
            setPromotions(res.data.data || []);
            const { total, page: current, limit: pageSize } = res.data.pagination;
            setPagination({ current, pageSize, total });
        } catch (err) {
            console.error(err);
            message.error("Không thể tải danh sách khuyến mãi");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPromotions();
    }, [search]);

    // === GÁN GIÁ TRỊ KHI EDIT ===
    useEffect(() => {
        if (open && editing) {
            form.setFieldsValue({
                TenChuongTrinh: editing.TenChuongTrinh,
                PhanTramKM: editing.PhanTramKM,
                GiaKM: Number(editing.GiaKM),
                NgayBatDau: editing.NgayBatDau ? dayjs(editing.NgayBatDau) : null,
                NgayKetThuc: editing.NgayKetThuc ? dayjs(editing.NgayKetThuc) : null,
            });
        } else {
            form.resetFields();
        }
    }, [open, editing, form]);

    // === THÊM / SỬA ===
    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            const payload = {
                ...values,
                NgayBatDau: values.NgayBatDau ? values.NgayBatDau.format("YYYY-MM-DD") : null,
                NgayKetThuc: values.NgayKetThuc ? values.NgayKetThuc.format("YYYY-MM-DD") : null,
            };

            if (editing) {
                await promotionApi.update(editing.MaKM, payload);
                message.success("Cập nhật khuyến mãi thành công");
            } else {
                await promotionApi.create(payload);
                message.success("Thêm khuyến mãi mới thành công");
            }

            setOpen(false);
            setEditing(null);
            form.resetFields();
            fetchPromotions(pagination.current);
        } catch (err) {
            console.error(err?.response?.data || err);
            message.error(err?.response?.data?.message || "Lỗi khi lưu khuyến mãi");
        }
    };

    // === XOÁ ===
    const handleDelete = async (id) => {
        try {
            await promotionApi.delete(id);
            message.success("Đã xoá khuyến mãi");
            fetchPromotions(pagination.current);
        } catch {
            message.error("Không thể xoá khuyến mãi");
        }
    };

    // === PHÂN TRANG ===
    const handleTableChange = (pager) => {
        fetchPromotions(pager.current, pager.pageSize);
    };

    // === CỘT BẢNG ===
    const columns = [
        { title: "Mã KM", dataIndex: "MaKM", key: "MaKM", width: 80, align: "center" },
        { title: "Tên chương trình", dataIndex: "TenChuongTrinh", key: "TenChuongTrinh" },
        {
            title: "Phần trăm KM (%)",
            dataIndex: "PhanTramKM",
            key: "PhanTramKM",
            align: "center",
            width: 130,
        },
        {
            title: "Giá KM (₫)",
            dataIndex: "GiaKM",
            key: "GiaKM",
            align: "right",
            render: (v) => Number(v).toLocaleString("vi-VN"),
            width: 140,
        },
        {
            title: "Ngày bắt đầu",
            dataIndex: "NgayBatDau",
            key: "NgayBatDau",
            render: (v) =>
                v
                    ? new Date(v).toLocaleDateString("vi-VN", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                    })
                    : "—",
            width: 120,
        },
        {
            title: "Ngày kết thúc",
            dataIndex: "NgayKetThuc",
            key: "NgayKetThuc",
            render: (v) =>
                v
                    ? new Date(v).toLocaleDateString("vi-VN", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                    })
                    : "—",
            width: 120,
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
                        title="Xoá khuyến mãi này?"
                        onConfirm={() => handleDelete(record.MaKM)}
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
                        placeholder="Tìm theo tên chương trình..."
                        prefix={<SearchOutlined />}
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            fetchPromotions(1, pagination.pageSize, e.target.value);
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
                        Thêm khuyến mãi
                    </Button>
                </Col>
            </Row>

            {/* BẢNG */}
            <Table
                loading={loading}
                columns={columns}
                dataSource={promotions}
                rowKey="MaKM"
                bordered
                pagination={{
                    current: pagination.current,
                    pageSize: pagination.pageSize,
                    total: pagination.total,
                    showSizeChanger: true,
                    showTotal: (t) => `Tổng ${t} khuyến mãi`,
                }}
                onChange={handleTableChange}
                scroll={{ x: "max-content" }}
            />

            {/* MODAL THÊM / SỬA */}
            <Modal
                title={editing ? "Chỉnh sửa khuyến mãi" : "Thêm khuyến mãi mới"}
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
                        name="TenChuongTrinh"
                        label="Tên chương trình"
                        rules={[{ required: true, message: "Vui lòng nhập tên chương trình" }]}
                    >
                        <Input placeholder="Nhập tên chương trình khuyến mãi" />
                    </Form.Item>

                    <Form.Item
                        name="PhanTramKM"
                        label="Phần trăm khuyến mãi (%)"
                        rules={[{ required: true, message: "Vui lòng nhập phần trăm khuyến mãi" }]}
                    >
                        <InputNumber min={0} max={100} style={{ width: "100%" }} />
                    </Form.Item>

                    <Form.Item name="GiaKM" label="Giá khuyến mãi (₫)">
                        <InputNumber
                            min={0}
                            style={{ width: "100%" }}
                            formatter={(v) => `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                            parser={(v) => v.replace(/\$\s?|(,*)/g, "")}
                        />
                    </Form.Item>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="NgayBatDau" label="Ngày bắt đầu">
                                <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="NgayKetThuc" label="Ngày kết thúc">
                                <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" />
                            </Form.Item>
                        </Col>
                    </Row>
                </Form>
            </Modal>
        </div>
    );
}
