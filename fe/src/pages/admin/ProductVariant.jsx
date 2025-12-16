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
import { colorApi } from "../../api/admin/colorApi";
import { sizeApi } from "../../api/admin/sizeApi";
import { productVariantApi } from "../../api/admin/productVariantApi";

export default function ProductVariant() {
    const [variants, setVariants] = useState([]);
    const [products, setProducts] = useState([]);
    const [colors, setColors] = useState([]);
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

    // === FETCH DATA ===
    const fetchProducts = async () => {
        try {
            const res = await productApi.getAll();
            setProducts(res.data.products || res.data || []);
        } catch (err) {
            console.error(err);
            message.error("Không thể tải sản phẩm");
        }
    };

    const fetchColors = async () => {
        try {
            const res = await colorApi.getAll();
            setColors(res.data.colors || res.data || []);
        } catch (err) {
            console.error(err);
            message.error("Không thể tải màu sắc");
        }
    };

    const fetchSizes = async () => {
        try {
            const res = await sizeApi.getAll();
            setSizes(res.data.sizes || res.data || []);
        } catch (err) {
            console.error(err);
            message.error("Không thể tải kích cỡ");
        }
    };

    const fetchVariants = async (page = 1, limit = pagination.pageSize, searchValue = search) => {
        try {
            setLoading(true);
            const res = await productVariantApi.getList(page, limit, searchValue);
            setVariants(res.data.data || []);
            const { total, page: current, limit: pageSize } = res.data.pagination;
            setPagination({ current, pageSize, total });
        } catch (err) {
            console.error(err);
            message.error("Không thể tải danh sách biến thể");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
        fetchColors();
        fetchSizes();
        fetchVariants();
    }, [search]);

    // === GÁN FORM KHI EDIT ===
    useEffect(() => {
        if (open && editing) {
            form.setFieldsValue({
                MaSP: editing.MaSP,
                MaMau: editing.MaMau,
                MaKichCo: editing.MaKichCo,
                SoLuongCon: editing.SoLuongCon,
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
                HinhAnh: values.HinhAnh?.[0]?.originFileObj || null, // Upload trả mảng fileList
            };

            if (editing) {
                console.log(editing.id)
                await productVariantApi.update(editing.MaSSM, formData);
                message.success("Cập nhật biến thể thành công");
            } else {
                await productVariantApi.create(formData);
                message.success("Thêm biến thể mới thành công");
            }
            setOpen(false);
            setEditing(null);
            form.resetFields();
            fetchVariants(pagination.current);
        } catch (err) {
            console.error(err?.response?.data || err);
            message.error(err?.response?.data?.message || "Lỗi khi lưu biến thể");
        }
    };

    // === XOÁ ===
    const handleDelete = async (id) => {
        try {
            await productVariantApi.delete(id);
            message.success("Đã xoá biến thể");
            fetchVariants(pagination.current);
        } catch {
            message.error("Không thể xoá biến thể");
        }
    };

    // === PHÂN TRANG ===
    const handleTableChange = (pager) => {
        fetchVariants(pager.current, pager.pageSize);
    };

    // === CỘT ===
    const columns = [
        { title: "ID", dataIndex: "MaSSM", key: "MaSSM", align: "center", width: 80 },
        {
            title: "Ảnh",
            dataIndex: "HinhAnh",
            key: "HinhAnh",
            align: "center",
            width: 120,
            render: (v) =>
                v ? (
                    <img
                        src={`http://127.0.0.1:3001/uploads/${v}`}
                        alt="ảnh sản phẩm"
                        style={{ width: 120, height: 100, objectFit: "cover", borderRadius: 6 }}
                    />
                ) : (
                    <span style={{ color: "#aaa" }}>Chưa có</span>
                ),
        },
        {
            title: "Sản phẩm",
            dataIndex: "SanPham",
            key: "SanPham",
            render: (sp) => sp?.TenSP || "—",
        },
        {
            title: "Màu sắc",
            dataIndex: "Mau",
            key: "Mau",
            render: (m) => m?.TenMau || "—",
            width: 120,
        },
        {
            title: "Kích cỡ",
            dataIndex: "KichCo",
            key: "KichCo",
            render: (kc) => kc?.TenKichCo || "—",
            width: 120,
        },
        {
            title: "Số lượng còn",
            dataIndex: "SoLuongCon",
            key: "SoLuongCon",
            align: "center",
            width: 120,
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
                        title="Xoá biến thể này?"
                        onConfirm={() => handleDelete(record.MaSSM)}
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
                        placeholder="Tìm theo sản phẩm..."
                        prefix={<SearchOutlined />}
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            fetchVariants(1, pagination.pageSize, e.target.value);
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
                        Thêm biến thể
                    </Button>
                </Col>
            </Row>

            {/* BẢNG */}
            <Table
                loading={loading}
                columns={columns}
                dataSource={variants}
                rowKey="id"
                bordered
                pagination={{
                    current: pagination.current,
                    pageSize: pagination.pageSize,
                    total: pagination.total,
                    showSizeChanger: true,
                    showTotal: (t) => `Tổng ${t} biến thể`,
                }}
                onChange={handleTableChange}
                scroll={{ x: "max-content" }}
            />

            {/* MODAL */}
            <Modal
                title={editing ? "Chỉnh sửa biến thể" : "Thêm biến thể mới"}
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
                        name="MaSP"
                        label="Sản phẩm"
                        rules={[{ required: true, message: "Vui lòng chọn sản phẩm" }]}
                    >
                        <Select
                            placeholder="Chọn sản phẩm"
                            options={products.map((p) => ({
                                value: p.MaSP,
                                label: p.TenSP,
                            }))}
                        />
                    </Form.Item>

                    <Form.Item
                        name="MaMau"
                        label="Màu sắc"
                        rules={[{ required: true, message: "Vui lòng chọn màu" }]}
                    >
                        <Select
                            placeholder="Chọn màu"
                            options={colors.map((m) => ({
                                value: m.MaMau,
                                label: m.TenMau,
                            }))}
                        />
                    </Form.Item>

                    <Form.Item
                        name="MaKichCo"
                        label="Kích cỡ"
                        rules={[{ required: true, message: "Vui lòng chọn kích cỡ" }]}
                    >
                        <Select
                            placeholder="Chọn kích cỡ"
                            options={sizes.map((s) => ({
                                value: s.MaKichCo,
                                label: s.TenKichCo,
                            }))}
                        />
                    </Form.Item>

                    <Form.Item
                        name="SoLuongCon"
                        label="Số lượng còn"
                        rules={[{ required: true, message: "Vui lòng nhập số lượng" }]}
                    >
                        <InputNumber style={{ width: "100%" }} min={0} />
                    </Form.Item>

                    <Form.Item
                        name="HinhAnh"
                        label="Hình Ảnh"
                        valuePropName="fileList"
                        getValueFromEvent={(e) => (Array.isArray(e) ? e : e && e.fileList)}
                        rules={[{ required: !editing, message: "Vui lòng chọn ảnh" }]}
                    >
                        <Upload
                            name="HinhAnh" // phải trùng với field trên server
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
