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
    Select,
} from "antd";
import {
    PlusOutlined,
    DeleteOutlined,
    SearchOutlined,
    UploadOutlined,
} from "@ant-design/icons";
import { imageApi } from "../../api/admin/imageApi";
import { productApi } from "../../api/admin/productApi";

export default function Image() {
    const [images, setImages] = useState([]);
    const [products, setProducts] = useState([]);
    const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const [form] = Form.useForm();
    const [search, setSearch] = useState("");

    // === LẤY DANH SÁCH ẢNH ===
    const fetchImages = async (page, limit = pagination.pageSize, searchValue = search) => {
        try {
            const currentPage = page || pagination.current;
            setLoading(true);
            const res = await imageApi.getList(currentPage, limit, searchValue);
            setImages(res.data.data || []);
            const { total, page: current, limit: pageSize } = res.data.pagination;
            setPagination({ current, pageSize, total });
        } catch (err) {
            console.error(err);
            message.error("Không thể tải danh sách ảnh");
        } finally {
            setLoading(false);
        }
    };

    // === LẤY DANH SÁCH SẢN PHẨM ===
    const fetchProducts = async () => {
        try {
            const res = await productApi.getAll();
            setProducts(res.data.products || []);
        } catch (err) {
            console.error(err);
            message.error("Không thể tải danh sách sản phẩm");
        }
    };

    // LẦN ĐẦU LOAD
    useEffect(() => {
        fetchProducts();
        fetchImages(1);
    }, []);

    // SEARCH
    useEffect(() => {
        const delay = setTimeout(() => fetchImages(1, pagination.pageSize, search), 300);
        return () => clearTimeout(delay);
    }, [search]);

    // === UPLOAD NHIỀU ẢNH ===
    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            const formData = new FormData();
            formData.append("MaSP", values.MaSP);
            (values.files || []).forEach((f) => {
                if (f.originFileObj) formData.append("files", f.originFileObj);
            });

            await imageApi.create(formData);
            message.success("Tải lên ảnh thành công");
            setOpen(false);
            form.resetFields();
            fetchImages(pagination.current);
        } catch (err) {
            console.error(err);
            message.error(err?.response?.data?.message || "Lỗi khi tải lên ảnh");
        }
    };

    // === XOÁ ẢNH ===
    const handleDelete = async (id) => {
        try {
            await imageApi.delete(id);
            message.success("Đã xoá ảnh");
            // nếu hết bản ghi trên trang thì lùi về trang trước
            const remaining = images.length - 1;
            const newPage =
                remaining === 0 && pagination.current > 1
                    ? pagination.current - 1
                    : pagination.current;
            fetchImages(newPage);
        } catch {
            message.error("Không thể xoá ảnh");
        }
    };

    // === CỘT BẢNG ===
    const columns = [
        { title: "Mã Ảnh", dataIndex: "MaAnh", key: "MaAnh", align: "center", width:  120},
        {
            title: "Ảnh",
            dataIndex: "DuongDanHinhAnh",
            key: "DuongDanHinhAnh",
            render: (v) =>
                v ? (
                    <img
                        src={`http://127.0.0.1:3001/uploads/${v}`}
                        alt="ảnh"
                        style={{ width: 100, height: 100, objectFit: "cover", borderRadius: 6 }}
                    />
                ) : (
                    <span style={{ color: "#aaa" }}>Chưa có</span>
                ),
            align: "center",
            width: 200,
        },
        {
            title: "Sản phẩm",
            dataIndex: "SanPham",
            key: "SanPham",
            render: (sp) => sp?.TenSP || "—",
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
            align: "center",
            width: 120,
        },
        {
            title: "Hành động",
            key: "action",
            align: "center",
            width: 100,
            render: (_, record) => (
                <Popconfirm
                    title="Xoá ảnh này?"
                    onConfirm={() => handleDelete(record.MaAnh)}
                >
                    <Button danger type="link" icon={<DeleteOutlined />} />
                </Popconfirm>
            ),
        },
    ];

    // === KHI CHUYỂN TRANG ===
    const handleTableChange = (pager) => {
        fetchImages(pager.current, pager.pageSize);
    };

    return (
        <div>
            {/* THANH TÌM KIẾM + NÚT THÊM */}
            <Row gutter={[8, 8]} style={{ marginBottom: 16 }}>
                <Col xs={24} sm={12} md={8} lg={6}>
                    <Input
                        placeholder="Tìm theo sản phẩm..."
                        prefix={<SearchOutlined />}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        allowClear
                    />
                </Col>
                <Col xs={24} sm={12} md={8} lg={4}>
                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={() => setOpen(true)}
                        block
                    >
                        Upload ảnh
                    </Button>
                </Col>
            </Row>

            {/* BẢNG DỮ LIỆU */}
            <Table
                loading={loading}
                columns={columns}
                dataSource={images}
                rowKey="MaAnh"
                bordered
                pagination={{
                    current: pagination.current,
                    pageSize: pagination.pageSize,
                    total: pagination.total,
                    showSizeChanger: true,
                    showTotal: (t) => `Tổng ${t} ảnh`,
                }}
                onChange={handleTableChange}
                scroll={{ x: "max-content" }}
            />

            {/* MODAL UPLOAD */}
            <Modal
                title="Tải lên nhiều ảnh"
                open={open}
                onCancel={() => {
                    setOpen(false);
                    form.resetFields();
                }}
                onOk={handleSubmit}
                okText="Tải lên"
                cancelText="Hủy"
                destroyOnHide
            >
                <Form layout="vertical" form={form}>
                    <Form.Item name="MaSP" label="Sản phẩm" rules={[{ required: true }]}>
                        <Select
                            placeholder="Chọn sản phẩm"
                            options={products.map((p) => ({
                                value: p.MaSP,
                                label: p.TenSP,
                            }))}
                        />
                    </Form.Item>

                    <Form.Item
                        name="files"
                        label="Ảnh sản phẩm"
                        valuePropName="fileList"
                        getValueFromEvent={(e) => (Array.isArray(e) ? e : e && e.fileList)}
                        rules={[{ required: true, message: "Chọn ít nhất 1 ảnh" }]}
                    >
                        <Upload
                            multiple
                            name="files"
                            listType="picture"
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
