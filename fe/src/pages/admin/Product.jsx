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
    Upload,
    Select,
} from "antd";
import {
    PlusOutlined,
    EditOutlined,
    DeleteOutlined,
    SearchOutlined,
    UploadOutlined,
} from "@ant-design/icons";
import { productApi } from "../../api/admin/productApi";
import { categoryApi } from "../../api/admin/categoryApi";

export default function Product() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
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

    // === LẤY DANH MỤC ===
    const fetchCategories = async () => {
        try {
            const res = await categoryApi.getAll();
            setCategories(res.data.categories || res.data || []);
        } catch (err) {
            console.error(err);
            message.error("Không thể tải danh mục");
        }
    };

    // === LẤY SẢN PHẨM ===
    const fetchProducts = async (page = 1, limit = pagination.pageSize, searchValue = search) => {
        try {
            setLoading(true);
            const res = await productApi.getList(page, limit, searchValue);
            setProducts(res.data.data || []);
            const { total, page: current, limit: pageSize } = res.data.pagination;
            setPagination({ current, pageSize, total });
        } catch (err) {
            console.error(err);
            message.error("Không thể tải danh sách sản phẩm");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
        fetchProducts();
    }, [search]);

    // === GÁN GIÁ TRỊ FORM KHI EDIT ===
    useEffect(() => {
        if (open && editing) {
            form.setFieldsValue({
                MaDM: editing.MaDM,
                TenSP: editing.TenSP,
                MoTa: editing.MoTa,
                ChatLieu: editing.ChatLieu,
                GiaGoc: Number(editing.GiaGoc),
            });
        } else {
            form.resetFields();
        }
    }, [open, editing, form]);

    // === THÊM / SỬA ===
    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();

            // Chuẩn hóa dữ liệu form
            const formData = {
                ...values,
                Mau: values.Mau?.[0]?.originFileObj || null, // Upload trả mảng fileList
            };

            if (editing) {
                await productApi.update(editing.MaSP, formData);
                message.success("Cập nhật sản phẩm thành công");
            } else {
                await productApi.create(formData);
                message.success("Thêm sản phẩm mới thành công");
            }

            setOpen(false);
            setEditing(null);
            form.resetFields();
            fetchProducts(pagination.current);
        } catch (err) {
            console.error(err?.response?.data || err);
            message.error(err?.response?.data?.message || "Lỗi khi lưu sản phẩm");
        }
    };

    // === XOÁ ===
    const handleDelete = async (id) => {
        try {
            await productApi.delete(id);
            message.success("Đã xoá sản phẩm");
            fetchProducts(pagination.current);
        } catch {
            message.error("Không thể xoá sản phẩm");
        }
    };

    // === PHÂN TRANG ===
    const handleTableChange = (pager) => {
        fetchProducts(pager.current, pager.pageSize);
    };

    // === CỘT BẢNG ===
    const columns = [
        { title: "Mã SP", dataIndex: "MaSP", key: "MaSP", width: 80, align: "center" },
        {
            title: "Ảnh",
            dataIndex: "Mau",
            key: "Mau",
            align: "center",
            width: 150,
            render: (v) =>
                v ? (
                    <img
                        src={`http://127.0.0.1:3001/uploads/${v}`}
                        alt="ảnh sản phẩm"
                        style={{ width: 150, height: 150, objectFit: "cover", borderRadius: 6 }}
                    />
                ) : (
                    <span style={{ color: "#aaa" }}>Chưa có</span>
                ),
        },
        { title: "Tên sản phẩm", dataIndex: "TenSP", key: "TenSP" },
        {
            title: "Danh mục",
            dataIndex: "MaDM",
            key: "MaDM",
            render: (id) => categories.find((c) => c.MaDM === id)?.TenDM || "—",
            width: 160,
        },
        { title: "Chất liệu", dataIndex: "ChatLieu", key: "ChatLieu", width: 150 },
        {
            title: "Giá gốc (₫)",
            dataIndex: "GiaGoc",
            key: "GiaGoc",
            align: "right",
            render: (v) => Number(v).toLocaleString("vi-VN"),
            width: 140,
        },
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
                        title="Xoá sản phẩm này?"
                        onConfirm={() => handleDelete(record.MaSP)}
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
                        placeholder="Tìm theo tên sản phẩm..."
                        prefix={<SearchOutlined />}
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            fetchProducts(1, pagination.pageSize, e.target.value);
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
                        Thêm sản phẩm
                    </Button>
                </Col>
            </Row>

            {/* BẢNG */}
            <Table
                loading={loading}
                columns={columns}
                dataSource={products}
                rowKey="MaSP"
                bordered
                pagination={{
                    current: pagination.current,
                    pageSize: pagination.pageSize,
                    total: pagination.total,
                    showSizeChanger: true,
                    showTotal: (t) => `Tổng ${t} sản phẩm`,
                }}
                onChange={handleTableChange}
                scroll={{ x: "max-content" }}
            />

            {/* MODAL THÊM / SỬA */}
            <Modal
                title={editing ? "Chỉnh sửa sản phẩm" : "Thêm sản phẩm mới"}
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
                        name="MaDM"
                        label="Danh mục"
                        rules={[{ required: true, message: "Vui lòng chọn danh mục" }]}
                    >
                        <Select
                            placeholder="Chọn danh mục"
                            options={categories.map((c) => ({
                                value: c.MaDM,
                                label: c.TenDM,
                            }))}
                        />
                    </Form.Item>

                    <Form.Item
                        name="TenSP"
                        label="Tên sản phẩm"
                        rules={[{ required: true, message: "Vui lòng nhập tên sản phẩm" }]}
                    >
                        <Input placeholder="Nhập tên sản phẩm" />
                    </Form.Item>

                    <Form.Item
                        name="Mau"
                        label="Ảnh sản phẩm"
                        valuePropName="fileList"
                        getValueFromEvent={(e) => (Array.isArray(e) ? e : e && e.fileList)}
                        rules={[{ required: !editing, message: "Vui lòng chọn ảnh" }]}
                    >
                        <Upload
                            name="Mau" // phải trùng với field trên server
                            listType="picture"
                            maxCount={1}
                            beforeUpload={() => false}
                        >
                            <Button icon={<UploadOutlined />}>Chọn ảnh</Button>
                        </Upload>
                    </Form.Item>

                    <Form.Item name="ChatLieu" label="Chất liệu">
                        <Input placeholder="Nhập chất liệu" />
                    </Form.Item>

                    <Form.Item name="GiaGoc" label="Giá gốc (₫)">
                        <InputNumber
                            style={{ width: "100%" }}
                            min={0}
                            formatter={(v) => `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                            parser={(v) => v.replace(/\$\s?|(,*)/g, "")}
                        />
                    </Form.Item>

                    <Form.Item name="MoTa" label="Mô tả">
                        <Input.TextArea rows={4} placeholder="Nhập mô tả sản phẩm..." />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}
